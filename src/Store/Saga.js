import { all } from "redux-saga/effects";
// fork

export default function* rootSaga() {
//   const product = Object.values(productsaga).map((saga) => {
//     return fork(saga);
//   });
  yield all([]);
}
