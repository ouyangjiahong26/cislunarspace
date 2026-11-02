import { describe, expect, test, beforeEach, afterEach } from 'vitest';
import fs from 'fs';
import path from 'path';
import os from 'os';
import { generatePublicationsArtifact } from './publications.ts';
import { formatEntryGb7714, parseBibEntries } from './bibliography.ts';
import type { PublicationEntry } from '../theme/utils/publications.ts';

const BIB_CONTENT = `@article{beolchi2024,
  author  = {Beolchi, Andrea and Losa, David and Gao, Ya},
  title   = {Multiple-Arc Optimization of Low-Thrust Earth--Moon Orbit Transfers},
  journal = {Acta Astronautica},
  year    = {2024},
  month   = jul,
  volume  = {221},
  pages   = {415--427},
  doi     = {10.1016/j.actaastro.2024.04.030},
}

@article{legacy2019,
  author  = {Doe, Jane},
  title   = {A Legacy Note},
  journal = {acta astronautica},
  year    = {2019},
}

@article{andVariant,
  author  = {Smith, Bob},
  title   = {Ampersand Venue},
  journal = {Acta \& Astronautica},
  year    = {2019},
}

@article{etAl,
  author  = {Zuber, Maria T. and Smith, David E. and Watkins, Michael M. and others},
  title   = {Et Al Placeholder},
  journal = {Science},
  year    = {2013},
}

@misc{noMeta,
  author = {{Lunar Research Consortium}},
  title  = {Untitled Times},
}

@article{badMonth,
  author  = {Wang, Wei},
  title   = {Invalid Month Paper},
  journal = {Journal of Tests},
  year    = {2020},
  month   = {13},
}
`;

function entryOf(entries: PublicationEntry[], id: string): PublicationEntry {
  const found = entries.find((entry) => entry.id === id);
  if (!found) throw new Error(`entry not found: ${id}`);
  return found;
}

const ALL_IDS = ['beolchi2024', 'legacy2019', 'andVariant', 'etAl', 'noMeta', 'badMonth'];

function citedOf(...ids: string[]): Set<string> {
  return new Set(ids);
}

describe('generatePublicationsArtifact', () => {
  let tmpDir: string;

  beforeEach(() => {
    tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'pub-test-'));
  });

  afterEach(() => {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  });

  test('excludes entries never cited by any markdown page', () => {
    const data = generatePublicationsArtifact(
      BIB_CONTENT,
      tmpDir,
      citedOf('beolchi2024', 'legacy2019'),
    );

    const ids = data.entries.map((entry) => entry.id);
    expect(ids).toEqual(['beolchi2024', 'legacy2019']);
    expect(ids).not.toContain('noMeta');
    expect(ids).not.toContain('badMonth');

    const outputPath = path.join(tmpDir, 'public', 'publications.json');
    expect(fs.existsSync(outputPath)).toBe(true);
    const written = JSON.parse(fs.readFileSync(outputPath, 'utf-8')) as typeof data;
    expect(written.entries).toHaveLength(2);
  });

  test('keeps every cited entry regardless of field completeness', () => {
    const { entries } = generatePublicationsArtifact(BIB_CONTENT, tmpDir, citedOf(...ALL_IDS));
    expect(entries.map((entry) => entry.id).sort()).toEqual([...ALL_IDS].sort());
  });

  test('maps fields and leaves missing year, month and venue as null', () => {
    const { entries } = generatePublicationsArtifact(BIB_CONTENT, tmpDir, citedOf(...ALL_IDS));

    const full = entryOf(entries, 'beolchi2024');
    expect(full.title).toBe('Multiple-Arc Optimization of Low-Thrust Earth–Moon Orbit Transfers');
    expect(full.authors).toEqual(['Beolchi, Andrea', 'Losa, David', 'Gao, Ya']);
    expect(full.year).toBe(2024);
    expect(full.month).toBe(7);
    expect(full.venue).toBe('Acta Astronautica');
    expect(full.venueKey).toBe('acta astronautica');
    expect(full.volume).toBe('221');
    expect(full.pages).toBe('415-427');
    expect(full.doi).toBe('10.1016/j.actaastro.2024.04.030');

    const bare = entryOf(entries, 'noMeta');
    expect(bare.year).toBeNull();
    expect(bare.month).toBeNull();
    expect(bare.venue).toBeNull();
    expect(bare.venueKey).toBeNull();
    expect(bare.pages).toBeNull();
    expect(bare.doi).toBeNull();
    expect(bare.authors).toEqual(['Lunar Research Consortium']);
    expect(bare.type).toBe('document');
  });

  test('merges venue variants by case and ampersand into one venueKey', () => {
    const { entries } = generatePublicationsArtifact(BIB_CONTENT, tmpDir, citedOf(...ALL_IDS));

    const legacy = entryOf(entries, 'legacy2019');
    const amp = entryOf(entries, 'andVariant');
    const full = entryOf(entries, 'beolchi2024');

    expect(legacy.venueKey).toBe(full.venueKey);
    expect(amp.venueKey).toBe('acta and astronautica');
    expect(legacy.venue).toBe('acta astronautica');
  });

  test('nullifies month values outside 1 to 12', () => {
    const { entries } = generatePublicationsArtifact(BIB_CONTENT, tmpDir, citedOf(...ALL_IDS));
    const bad = entryOf(entries, 'badMonth');
    expect(bad.year).toBe(2020);
    expect(bad.month).toBeNull();
  });

  test('throws on duplicate ids even when the id is uncited', () => {
    const duplicated = `${BIB_CONTENT}\n@misc{noMeta, title = {Second Copy},}\n`;
    expect(() => generatePublicationsArtifact(duplicated, tmpDir, citedOf('beolchi2024'))).toThrow(
      /noMeta/,
    );
    expect(fs.existsSync(path.join(tmpDir, 'public', 'publications.json'))).toBe(false);
  });

  test('reuses formatEntryGb7714 for the formatted field', () => {
    const { entries } = generatePublicationsArtifact(BIB_CONTENT, tmpDir, citedOf(...ALL_IDS));
    const raw = parseBibEntries(BIB_CONTENT).find((entry) => entry.id === 'beolchi2024');
    expect(raw).toBeDefined();
    const full = entryOf(entries, 'beolchi2024');
    expect(full.formatted).toBe(formatEntryGb7714(raw));
    expect(full.formatted).toContain('[J]');
  });

  test('drops et al placeholders but keeps the truncation signal', () => {
    const { entries } = generatePublicationsArtifact(BIB_CONTENT, tmpDir, citedOf(...ALL_IDS));

    const etAl = entryOf(entries, 'etAl');
    expect(etAl.authors).toEqual(['Zuber, Maria T.', 'Smith, David E.', 'Watkins, Michael M.']);
    expect(etAl.authorsTruncated).toBe(true);

    const full = entryOf(entries, 'beolchi2024');
    expect(full.authorsTruncated).toBe(false);
  });

  test('sorts by year desc and month desc with nulls last', () => {
    const { entries } = generatePublicationsArtifact(BIB_CONTENT, tmpDir, citedOf(...ALL_IDS));
    const years = entries.map((entry) => entry.year);
    expect(years).toEqual([2024, 2020, 2019, 2019, 2013, null]);
  });
});
