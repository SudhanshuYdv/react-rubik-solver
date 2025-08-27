function cloneCube(cube) {
  const newCube = {};
  for (const face in cube) {
    newCube[face] = [...cube[face]];
  }
  return newCube;
}

export const initialCubeState = {
  U: ['W', 'W', 'W', 'W', 'W', 'W', 'W', 'W', 'W'],
  L: ['O', 'O', 'O', 'O', 'O', 'O', 'O', 'O', 'O'],
  F: ['G', 'G', 'G', 'G', 'G', 'G', 'G', 'G', 'G'],
  R: ['R', 'R', 'R', 'R', 'R', 'R', 'R', 'R', 'R'],
  B: ['B', 'B', 'B', 'B', 'B', 'B', 'B', 'B', 'B'],
  D: ['Y', 'Y', 'Y', 'Y', 'Y', 'Y', 'Y', 'Y', 'Y'],
};

export function rotateF(cube) {
  const newCube = cloneCube(cube);
  const f = newCube.F;
  newCube.F = [f[6], f[3], f[0], f[7], f[4], f[1], f[8], f[5], f[2]];
  const temp = [newCube.U[6], newCube.U[7], newCube.U[8]];
  newCube.U[6] = newCube.L[8]; newCube.U[7] = newCube.L[5]; newCube.U[8] = newCube.L[2];
  newCube.L[2] = newCube.D[0]; newCube.L[5] = newCube.D[1]; newCube.L[8] = newCube.D[2];
  newCube.D[0] = newCube.R[6]; newCube.D[1] = newCube.R[3]; newCube.D[2] = newCube.R[0];
  newCube.R[0] = temp[0]; newCube.R[3] = temp[1]; newCube.R[6] = temp[2];
  return newCube;
}

export function rotateFPrime(cube) {
  const newCube = cloneCube(cube);
  const f = newCube.F;
  newCube.F = [f[2], f[5], f[8], f[1], f[4], f[7], f[0], f[3], f[6]];
  const temp = [newCube.U[6], newCube.U[7], newCube.U[8]];
  newCube.U[6] = newCube.R[0]; newCube.U[7] = newCube.R[3]; newCube.U[8] = newCube.R[6];
  newCube.R[0] = newCube.D[2]; newCube.R[3] = newCube.D[1]; newCube.R[6] = newCube.D[0];
  newCube.D[0] = newCube.L[2]; newCube.D[1] = newCube.L[5]; newCube.D[2] = newCube.L[8];
  newCube.L[2] = temp[2]; newCube.L[5] = temp[1]; newCube.L[8] = temp[0];
  return newCube;
}

export function rotateU(cube) {
  const newCube = cloneCube(cube);
  const f = newCube.U;
  newCube.U = [f[6], f[3], f[0], f[7], f[4], f[1], f[8], f[5], f[2]];
  const temp = [newCube.F[0], newCube.F[1], newCube.F[2]];
  newCube.F[0] = newCube.R[0]; newCube.F[1] = newCube.R[1]; newCube.F[2] = newCube.R[2];
  newCube.R[0] = newCube.B[0]; newCube.R[1] = newCube.B[1]; newCube.R[2] = newCube.B[2];
  newCube.B[0] = newCube.L[0]; newCube.B[1] = newCube.L[1]; newCube.B[2] = newCube.L[2];
  newCube.L[0] = temp[0]; newCube.L[1] = temp[1]; newCube.L[2] = temp[2];
  return newCube;
}

export function rotateUPrime(cube) {
  let newCube = rotateU(cube);
  newCube = rotateU(newCube);
  newCube = rotateU(newCube);
  return newCube;
}

export function rotateD(cube) {
  const newCube = cloneCube(cube);
  const f = newCube.D;
  newCube.D = [f[6], f[3], f[0], f[7], f[4], f[1], f[8], f[5], f[2]];
  const temp = [newCube.F[6], newCube.F[7], newCube.F[8]];
  newCube.F[6] = newCube.L[6]; newCube.F[7] = newCube.L[7]; newCube.F[8] = newCube.L[8];
  newCube.L[6] = newCube.B[6]; newCube.L[7] = newCube.B[7]; newCube.L[8] = newCube.B[8];
  newCube.B[6] = newCube.R[6]; newCube.B[7] = newCube.R[7]; newCube.B[8] = newCube.R[8];
  newCube.R[6] = temp[0]; newCube.R[7] = temp[1]; newCube.R[8] = temp[2];
  return newCube;
}

export function rotateDPrime(cube) {
  let newCube = rotateD(cube);
  newCube = rotateD(newCube);
  newCube = rotateD(newCube);
  return newCube;
}

export function rotateL(cube) {
  const newCube = cloneCube(cube);
  const f = newCube.L;
  newCube.L = [f[6], f[3], f[0], f[7], f[4], f[1], f[8], f[5], f[2]];
  const temp = [newCube.U[0], newCube.U[3], newCube.U[6]];
  newCube.U[0] = newCube.B[8]; newCube.U[3] = newCube.B[5]; newCube.U[6] = newCube.B[2];
  newCube.B[2] = newCube.D[6]; newCube.B[5] = newCube.D[3]; newCube.B[8] = newCube.D[0];
  newCube.D[0] = newCube.F[0]; newCube.D[3] = newCube.F[3]; newCube.D[6] = newCube.F[6];
  newCube.F[0] = temp[0]; newCube.F[3] = temp[1]; newCube.F[6] = temp[2];
  return newCube;
}

export function rotateLPrime(cube) {
  let newCube = rotateL(cube);
  newCube = rotateL(newCube);
  newCube = rotateL(newCube);
  return newCube;
}

export function rotateR(cube) {
  const newCube = cloneCube(cube);
  const f = newCube.R;
  newCube.R = [f[6], f[3], f[0], f[7], f[4], f[1], f[8], f[5], f[2]];
  const temp = [newCube.U[2], newCube.U[5], newCube.U[8]];
  newCube.U[2] = newCube.F[2]; newCube.U[5] = newCube.F[5]; newCube.U[8] = newCube.F[8];
  newCube.F[2] = newCube.D[2]; newCube.F[5] = newCube.D[5]; newCube.F[8] = newCube.D[8];
  newCube.D[2] = newCube.B[6]; newCube.D[5] = newCube.B[3]; newCube.D[8] = newCube.B[0];
  newCube.B[0] = temp[2]; newCube.B[3] = temp[1]; newCube.B[6] = temp[0];
  return newCube;
}

export function rotateRPrime(cube) {
  let newCube = rotateR(cube);
  newCube = rotateR(newCube);
  newCube = rotateR(newCube);
  return newCube;
}

export function rotateB(cube) {
  const newCube = cloneCube(cube);
  const f = newCube.B;
  newCube.B = [f[6], f[3], f[0], f[7], f[4], f[1], f[8], f[5], f[2]];
  const temp = [newCube.U[0], newCube.U[1], newCube.U[2]];
  newCube.U[0] = newCube.R[2]; newCube.U[1] = newCube.R[5]; newCube.U[2] = newCube.R[8];
  newCube.R[2] = newCube.D[8]; newCube.R[5] = newCube.D[7]; newCube.R[8] = newCube.D[6];
  newCube.D[6] = newCube.L[0]; newCube.D[7] = newCube.L[3]; newCube.D[8] = newCube.L[6];
  newCube.L[0] = temp[2]; newCube.L[3] = temp[1]; newCube.L[6] = temp[0];
  return newCube;
}

export function rotateBPrime(cube) {
  let newCube = rotateB(cube);
  newCube = rotateB(newCube);
  newCube = rotateB(newCube);
  return newCube;
}