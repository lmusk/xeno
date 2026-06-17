import * as React from 'react';
import { ScaleLoader } from 'react-spinners';

export interface LoadingPropsTable {
  loading: boolean
}
export default function LoadingTable ({loading}:LoadingPropsTable) {
  return (
    <>
      {loading ? (
        <div className="loading-table">
          <ScaleLoader color="#ffff" height={60} width={8} />
        </div>
      ) : (
        <></>
      )}
    </>
  );
}
