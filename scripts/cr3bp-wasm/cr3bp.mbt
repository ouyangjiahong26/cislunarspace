/// 平面圆型限制性三体问题积分器。
/// 轨迹缓冲区只分配一次，浏览器按索引读取每个点。
let max_points : Int = 6000
let xs : FixedArray[Double] = FixedArray::make(max_points, 0.0)
let ys : FixedArray[Double] = FixedArray::make(max_points, 0.0)

/// 旋转坐标系中的加速度。地球位于 (-mu, 0)，月球位于 (1 - mu, 0)。
fn accel(
  x : Double,
  y : Double,
  vx : Double,
  vy : Double,
  mu : Double,
) -> (Double, Double) {
  let dx1 = x + mu
  let dx2 = x - 1.0 + mu
  let r1sq = dx1 * dx1 + y * y
  let r2sq = dx2 * dx2 + y * y
  let r1c = r1sq * r1sq.sqrt()
  let r2c = r2sq * r2sq.sqrt()
  let ax = 2.0 * vy + x - (1.0 - mu) * dx1 / r1c - mu * dx2 / r2c
  let ay = -2.0 * vx + y - (1.0 - mu) * y / r1c - mu * y / r2c
  (ax, ay)
}

fn rk4_step(
  x : Double,
  y : Double,
  vx : Double,
  vy : Double,
  mu : Double,
  dt : Double,
) -> (Double, Double, Double, Double) {
  let h = dt * 0.5
  let (ax1, ay1) = accel(x, y, vx, vy, mu)
  let (ax2, ay2) = accel(x + h * vx, y + h * vy, vx + h * ax1, vy + h * ay1, mu)
  let (ax3, ay3) = accel(
    x + h * vx + h * h * ax1,
    y + h * vy + h * h * ay1,
    vx + h * ax2,
    vy + h * ay2,
    mu,
  )
  let (ax4, ay4) = accel(
    x + dt * vx + dt * dt * ax2 / 2.0,
    y + dt * vy + dt * dt * ay2 / 2.0,
    vx + dt * ax3,
    vy + dt * ay3,
    mu,
  )
  let nx = x + dt * (vx + dt * (ax1 + ax2 + ax3) / 6.0)
  let ny = y + dt * (vy + dt * (ay1 + ay2 + ay3) / 6.0)
  let nvx = vx + dt * (ax1 + 2.0 * ax2 + 2.0 * ax3 + ax4) / 6.0
  let nvy = vy + dt * (ay1 + 2.0 * ay2 + 2.0 * ay3 + ay4) / 6.0
  (nx, ny, nvx, nvy)
}

/// 判断状态是否仍在有效积分域内。掠过地球、月球或飞出显示范围时停止。
fn in_domain(x : Double, y : Double, mu : Double) -> Bool {
  let dx1 = x + mu
  let dx2 = x - 1.0 + mu
  let r1sq = dx1 * dx1 + y * y
  let r2sq = dx2 * dx2 + y * y
  r1sq > 1.0e-8 && r2sq > 1.0e-8 && x * x + y * y < 36.0
}

/// 从初始状态积分 steps 步，返回实际写入的点数。
#export_name("propagate")
pub fn propagate(
  x0 : Double,
  y0 : Double,
  vx0 : Double,
  vy0 : Double,
  mu : Double,
  dt : Double,
  steps : Int,
) -> Int {
  let mut x = x0
  let mut y = y0
  let mut vx = vx0
  let mut vy = vy0
  xs[0] = x0
  ys[0] = y0
  let mut n = 1
  let limit = if steps < max_points - 1 { steps } else { max_points - 1 }
  for i = 0; i < limit; i = i + 1 {
    if !in_domain(x, y, mu) {
      break
    }
    let (nx, ny, nvx, nvy) = rk4_step(x, y, vx, vy, mu, dt)
    x = nx
    y = ny
    vx = nvx
    vy = nvy
    xs[n] = x
    ys[n] = y
    n = n + 1
  }
  n
}

#export_name("point_x")
pub fn point_x(i : Int) -> Double {
  xs[i]
}

#export_name("point_y")
pub fn point_y(i : Int) -> Double {
  ys[i]
}

/// 雅可比常数，用于展示积分误差与轨迹所处的能量面。
#export_name("jacobi")
pub fn jacobi(
  x : Double,
  y : Double,
  vx : Double,
  vy : Double,
  mu : Double,
) -> Double {
  let dx1 = x + mu
  let dx2 = x - 1.0 + mu
  let r1 = (dx1 * dx1 + y * y).sqrt()
  let r2 = (dx2 * dx2 + y * y).sqrt()
  x * x + y * y + 2.0 * (1.0 - mu) / r1 + 2.0 * mu / r2 - vx * vx - vy * vy
}
