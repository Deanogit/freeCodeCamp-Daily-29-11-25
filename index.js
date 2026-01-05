// Ball Trajectory
// Today's challenge is inspired by the video game Pong, which was released November 29, 1972.

// Given a matrix (array of arrays) that includes the location of the ball (2), and the previous location of the ball (1), return the matrix indices for the next location of the ball.

// The ball always moves in a straight line.
// The movement direction is determined by how the ball moved from 1 to 2.
// The edges of the matrix are considered walls. If the balls hits a:
// top or bottom wall, it bounces by reversing its vertical direction.
// left or right wall, it bounces by reversing its horizontal direction.
// corner, it bounces by reversing both directions.

function getNextLocation(matrix) {
  console.log(matrix);
  // calculate velocity (dr,dc)
  let r1 = 0;
  let c1 = 0;
  let r2 = 0;
  let c2 = 0;

  // loop through matrix
  for (let row = 0; row < matrix.length; row++) {
    for (let col = 0; col < matrix[0].length; col++) {
      // find the indicies (r1, c1) for the value 1
      if (matrix[row][col] === 1) {
        // do something here
        // store r1, c1
        r1 = row;
        c1 = col;
      } else if (matrix[row][col] === 2) {
        // do something here
        r2 = row;
        c2 = col;
      }
    }
  }

  // find the indicies (r2, c2) for the value 2
  // the velocity is:
  let dr = r2 - r1;
  let dc = c2 - c1;

  // predict the ghost position
  let potR = r2 + dr;
  let potC = c2 + dc;

  // handle bounce
  // check vertical bounce
  if (potR < 0 || potR >= matrix.length) {
    dr = -dr; // reverse vertical direction
  }

  // check horizontal bounce
  if (potC < 0 || potC >= matrix[0].length) {
    dc = -dc;
  }

  return [r2 + dr, c2 + dc];
}
