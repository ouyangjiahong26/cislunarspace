---
title: Ephemeris, Orbit, and Environment Data Downloads
description: Core dataset resources for cislunar space research, including JPL ephemerides, orbit data, environment models, lunar terrain data, with download links and usage guides
keywords: cislunar datasets, JPL ephemeris, orbit data, lunar terrain data, space environment data, research resource downloads, DRO satellite
author: 天疆说
date: 2026-03-07
lastUpdated: 2026-04-26
wechatShare:
  title: Cislunar Space Dataset Resources
  desc: Downloads and usage guides for core datasets such as JPL ephemerides, lunar gravity field models, and space environment parameters.
  image: /logo.png
og:
  title: Cislunar Space Research Dataset Resources | Ephemeris, Orbit, and Environment Data Downloads
  description: Core dataset resources for cislunar space research, including JPL ephemerides, orbit data, environment models, lunar terrain data, with download links and usage guides
  image: /logo.png
  type: article
twitter:
  card: summary_large_image
  title: Cislunar Space Research Dataset Resources | Ephemeris, Orbit, and Environment Data Downloads
  description: Core dataset resources for cislunar space research, including JPL ephemerides, orbit data, environment models, lunar terrain data, with download links and usage guides
  image: /logo.png
permalink: /en/resources-tools/datasets/
---

# Dataset Downloads

## JPL Ephemerides

### Introduction to the DE Series

JPL ephemerides (Development Ephemerides) are high-precision planetary and lunar position data published by NASA's Jet Propulsion Laboratory and are widely used in deep-space missions.

### Available Versions

#### DE405 (suitable for general cislunar missions)

- Coverage: 1600-2200
- Accuracy: lunar position accuracy about 2-5 m
- Applicable scenarios: most cislunar mission analyses
- Download links:

  ```bash
  # Official FTP download
  ftp://ssd.jpl.nasa.gov/pub/eph/planets/ascii/de405/
  
  # Backup mirror
  https://naif.jpl.nasa.gov/pub/naif/generic_kernels/spk/planets/
  ```

#### DE421

- Coverage: 1900-2050
- Accuracy: lunar position accuracy about 1 m
- Features: includes more asteroid data
- Download link:

  ```bash
  ftp://ssd.jpl.nasa.gov/pub/eph/planets/ascii/de421/
  ```

#### DE430

- Coverage: 1550-2650
- Accuracy: lunar position accuracy about 0.5 m
- Features: includes lunar libration data
- Download link:

  ```bash
  ftp://ssd.jpl.nasa.gov/pub/eph/planets/ascii/de430/
  ```

#### DE440 (recommended for high-precision missions)

- Coverage: 1550-2650
- Accuracy: lunar position accuracy about 0.1 m
- Features: based on longer observation arcs and improved lunar ephemeris fitting, suitable for high-precision cislunar missions
- Reference: Park et al., 2021
- Download link:

  ```bash
  ftp://ssd.jpl.nasa.gov/pub/eph/planets/ascii/de440/
  ```

#### DE441

- Coverage: about 13200 BC to about 17191 AD
- Accuracy: comparable to DE440, but with an extremely long time span
- Features: suitable for historical backtracking and long-term orbit evolution studies
- Download link:

  ```bash
  ftp://ssd.jpl.nasa.gov/pub/eph/planets/ascii/de441/
  ```

### Data Format Notes

#### ASCII Format

```plaintext
# DE405 header example
*******************************************************************************
*    Copyright (C) 1991-2005 California Institute of Technology, Pasadena, CA *
*    All rights reserved.                                                     *
*******************************************************************************
*  Start Epoch: JD 2305424.50 (1599 DEC 09)                                  *
*  Final Epoch: JD 2525008.50 (2201 FEB 20)                                  *
*  Interval   : 4.0 days                                                     *
*******************************************************************************
```

#### Binary SPK Format

```bash
# SPK file download
https://naif.jpl.nasa.gov/pub/naif/generic_kernels/spk/planets/de405.bsp
```

### Usage Examples

#### Reading DE Ephemerides in Python

```python
import numpy as np
from astropy.time import Time
import jplephem

# Load the DE405 ephemeris
eph = jplephem.Ephemeris('de405.bsp')

# Compute Earth and Moon positions
jd = Time('2025-01-01').jd  # Julian date

# Earth position relative to the solar system barycenter
earth_pos = eph.position('earth', jd)

# Moon position relative to Earth
moon_pos = eph.position('moon', jd)

print(f"Earth position: {earth_pos} km")
print(f"Moon position: {moon_pos} km")
```

#### Reading DE Ephemerides in MATLAB

```matlab
% Use the MATLAB Aerospace Toolbox
jd = juliandate(datetime(2025,1,1));

% Read planetary positions
[earth_pos, earth_vel] = planetEphemeris(jd, 'Sun', 'Earth', '405');
[moon_pos, moon_vel] = planetEphemeris(jd, 'Earth', 'Moon', '405');

disp(['Earth position: ', num2str(earth_pos), ' km']);
disp(['Moon position: ', num2str(moon_pos), ' km']);
```

## Lunar Gravity Field Models

### Model Overview

Lunar gravity field models are used to compute the lunar gravitational potential accurately and are essential for lunar orbit design and maintenance.

### Main Models

#### GRGM Series (GRAIL Mission)

- GRGM900C: degree and order 900, spatial resolution about 5.6 km
- GRGM1200A: degree and order 1200, spatial resolution about 4.2 km
- GRGM660PRIM: degree and order 660, optimized for polar regions

#### GL Series (Historical Models)

- GL0660B: degree and order 660, based on historical data
- GL0900D: degree and order 900, combining multiple data sources

#### SGM Series (Japanese Models)

- SGM100i: degree and order 100, based on Kaguya data
- SGM150i: degree and order 150, higher-precision version

### Download Links

#### NASA PDS Archive

```bash
# GRAIL gravity field models
https://pds-geosciences.wustl.edu/grail/grail-l-lgrs-5-gravity-v1/

# Latest models
https://pgda.gsfc.nasa.gov/products/71
```

#### ISDC Data Portal

```bash
# European data archive
https://ssedata.gsfc.nasa.gov/archive/grail/
```

### Data Format

#### Spherical Harmonic Coefficient Files

```plaintext
# GRGM900C header example
Product_id           = "GRGM900C"
Model_name           = "GRGM900C"
Maximum_degree       = 900
Maximum_order        = 900
Reference_radius     = 1738000.0
Gm                   = 4902.80007
Background_model     = "LP165P"
Data_span_start      = 2012-03-01
Data_span_end        = 2012-12-31

# Coefficient data
degree order C_nm S_nm sigma_C sigma_S
2      0     -0.000909927 0.0 1.2e-10 0.0
2      1     0.000209148 0.000199979 2.3e-10 2.3e-10
2      2     0.000227744 -0.000259674 1.8e-10 1.8e-10
```

### Usage Examples

#### Computing Lunar Gravity in Python

```python
import numpy as np
import pyshtools

# Load the gravity field model
clm, slm = pyshtools.shio.read_shcoeffs('GRGM900C.gfc')

# Compute gravitational acceleration at a point
lat = 0.0    # latitude (degrees)
lon = 0.0    # longitude (degrees)
r = 1738.0   # radius (km)

# Compute gravitational potential
potential = pyshtools.expand.MakeGridPoint(clm, slm, lat, lon, r)

# Compute gravitational acceleration
g_lat, g_lon, g_r = pyshtools.expand.MakeGradientGridPoint(clm, slm, lat, lon, r)

print(f"Gravitational potential: {potential} m²/s²")
print(f"Gravitational acceleration: [{g_lat}, {g_lon}, {g_r}] m/s²")
```

## Space Environment Parameters

### Solar Radiation Data

#### Solar Constant

- Mean value: 1361 W/m²
- Variation range: ±0.1%
- Data sources: SORCE/TIM, TSIS-1

#### Download Links

```bash
# NASA solar radiation data
https://lasp.colorado.edu/lisird/data/

# Historical data
https://www.ncei.noaa.gov/products/climate-data-records/solar-irradiance
```

### Geomagnetic Field Models

#### IGRF Model

- International Geomagnetic Reference Field: updated every 5 years
- Order: 13 (1900-2020)
- Accuracy: about 50 nT

#### WMM Model

- World Magnetic Model: updated every 5 years
- Applicable region: global
- Accuracy: better than 100 nT

#### Download Links

```bash
# IGRF model
https://www.ngdc.noaa.gov/IAGA/vmod/igrf.html

# WMM model
https://www.ncei.noaa.gov/products/world-magnetic-model
```

### Upper Atmosphere Models

#### NRLMSISE-00

- Coverage altitude: 0-1000 km
- Parameters: temperature, density, composition
- Applicability: Earth orbit missions

#### JB2008

- Improved version: includes solar activity effects
- Accuracy: better than 15%
- Applicability: long-term orbit decay prediction

#### Download Links

```bash
# CelesTrak atmosphere models
https://celestrak.org/SpaceData/

# NASA space weather data
https://omniweb.gsfc.nasa.gov/
```

### Usage Examples

#### Computing Atmospheric Density

```python
import numpy as np
from spaceweather import sw_download
import msise00

# Download space weather data
sw_download.download_sw()

# Set parameters
alt = 400  # altitude (km)
lat = 30   # latitude (degrees)
lon = 120  # longitude (degrees)
year = 2025
doy = 1    # day of year
sec = 0    # seconds

# Compute atmospheric density
density = msise00.run(year, doy, sec, alt, lat, lon, 0, 0, 
                      f107=150, f107a=150, ap=4)

print(f"Atmospheric density: {density['Total']} kg/m³")
```

## Data Usage Guide

### Data Preprocessing

#### Format Conversion

```python
# Convert an ASCII ephemeris to binary
from jplephem import ascii2bin

ascii2bin.convert('de405.asc', 'de405.bsp')
```

#### Data Verification

```python
# Check data integrity
import hashlib

def verify_file(filepath, expected_md5):
    with open(filepath, 'rb') as f:
        file_hash = hashlib.md5(f.read()).hexdigest()
    
    if file_hash == expected_md5:
        print("File verification passed")
        return True
    else:
        print(f"File verification failed: {file_hash} != {expected_md5}")
        return False
```

### Best Practices

#### Data Management

1. Version control: record the data versions used
2. Backup strategy: keep multiple backups of important data
3. Metadata records: record data sources and processing history

#### Performance Optimization

```python
# Use memory mapping to improve large-file read performance
import numpy as np

# Memory-mapped read
data = np.memmap('large_data.bin', dtype='float64', mode='r')
```

### Frequently Asked Questions

#### Handling Missing Data

```python
def handle_missing_data(data, method='interpolate'):
    """
    Handle missing data
    """
    if method == 'interpolate':
        # Linear interpolation
        return np.interp(
            np.arange(len(data)),
            np.where(~np.isnan(data))[0],
            data[~np.isnan(data)]
        )
    elif method == 'forward_fill':
        # Forward fill
        mask = np.isnan(data)
        idx = np.where(~mask, np.arange(len(data)), 0)
        np.maximum.accumulate(idx, out=idx)
        return data[idx]
```

#### Data Update Strategy

```bash
# Automatic update script example
#!/bin/bash
# Update space weather data weekly
wget -q -O f107.txt https://omniweb.gsfc.nasa.gov/cgi/nx1.cgi
# Process and store the data
python process_spaceweather.py f107.txt
```

### Resource Links

#### Official Data Portals

- [NASA Planetary Data System](https://pds.nasa.gov/)
- [ESA Science Data Centre](https://www.cosmos.esa.int/)
- [JAXA Data Archive](https://data.darts.isas.jaxa.jp/)

#### Community Resources

- [Space Data Sharing Platform](https://spacedata.org/)
- [Astrodynamics Data Exchange](https://astrodynamics.org/data/)
- [Open Science Data Repository](https://zenodo.org/)

#### Software Tools

- [SPICE Toolkit](https://naif.jpl.nasa.gov/naif/toolkit.html)
- [HORIZONS System](https://ssd.jpl.nasa.gov/horizons/)
- [GMAT Data Interfaces](https://github.com/NASA-AMMOS/GMAT/wiki/Data-Interfaces)

---

## Measured Data from the Cislunar DRO Satellite Constellation

In April 2025, the Chinese Academy of Sciences Class A strategic priority program "Cislunar DRO Exploration and Research" achieved a major breakthrough: the DRO-A/B satellites successfully entered orbit and established inter-satellite links with the DRO-L satellite, marking the official completion of the world's first DRO-based cislunar three-satellite constellation. During two years in orbit, the three experimental satellites completed several world-first technical demonstrations:

- World-first low-energy DRO insertion: verified stable residence capability in DRO
- Low-energy maneuver transfer: new-principle verification of space-based measurement, orbit determination, and navigation
- 1.17 million km K-band inter-satellite link: established stable inter-satellite communication spanning 1.17 million km
- Tour of all libration points: the world's first spacecraft to visit all cislunar libration points in one mission

Related measured orbit data, ephemerides, and engineering parameters can be found in technical reports published by the Technology and Engineering Center for Space Utilization, Chinese Academy of Sciences.

### Data Sources

- Technology and Engineering Center for Space Utilization, Chinese Academy of Sciences: [https://www.csu.cas.cn/](https://www.csu.cas.cn/)
- China Lunar Exploration Program data: [http://www.clep.org.cn/](http://www.clep.org.cn/)
- NASA JPL cislunar mission data: [https://ssd.jpl.nasa.gov/](https://ssd.jpl.nasa.gov/)

---

*For more datasets and updates, follow the latest site news...*
