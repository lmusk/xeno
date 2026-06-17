import contractAbiERC721 from "../constants/abi/xnft-contract-erc721.json";

export interface NftToken {
  from?: string,
  to?: string,
  value?: number,

  [key:string]: any
}

export interface StateSendTransaction {
  receipt: (receipt: any) => void,
  transactionHash: (transactionHash: any) => void,
  error: (error: any) => void,

  [key:string]: any
}

const unit = "XENO_NFT"

/**
 * @description balanceOf token_id: XENO_NFT
 * @param transaction
 * @returns
 */
export const ownerNftTokenIds = async (web3Api: any) => {
  let nftTokenIds = []
  const xnftContract = new web3Api.web3
    .eth
    .Contract(
      checkContractAbi(web3Api.chainID as string, unit),
      selectContract(web3Api.networkItem, unit)
    );

  const ownNftOfAddress = await web3Api.web3.eth.getAccounts();
  try {
    const balanceOf = await xnftContract.methods.balanceOf(ownNftOfAddress[0])
      .call();

    for (let i = 0; i < balanceOf; i++) {
      const nftTokenId = await xnftContract.methods.tokenOfOwnerByIndex(ownNftOfAddress[0], i)
        .call();
      nftTokenIds.push(nftTokenId)
    }
  } catch (error) {
    console.log(error)
  }
  return nftTokenIds
};

/**
 * @description Send token XENO_NFT
 * @param transaction
 * @returns
 */
export const depositNft = async (transaction: NftToken, web3Api: any, callback: StateSendTransaction) => {
  console.log(transaction)
  switch (transaction?.unit) {
    case 'XENO_NFT':
      const unit = transaction.unit
      const xnftContract = new web3Api.web3
        .eth
        .Contract(
          checkContractAbi(web3Api.chainID as string, unit),
          selectContract(web3Api.networkItem, unit)
        );
      const gasPrice = await getGasPrice(web3Api.web3);
      console.log("transaction.value: " , transaction.value )
      const ownerAddress = await xnftContract.methods.ownerOf(transaction.value).call();
      console.log("ownerAddress: " , ownerAddress , " -- " ,transaction.from )
      if (ownerAddress !== transaction.from) {
        return callback.error({message: 'Owner has changed!'});
      }
      const gasAmount = await xnftContract.methods.transferFrom(transaction.from, transaction.to, web3Api.web3.utils.toWei(`${transaction.value}`, 'wei')).estimateGas({from: transaction.from});

      return xnftContract.methods.transferFrom(transaction.from, transaction.to, transaction.value)
        .send({
          from: transaction.from,
          gasPrice: gasPrice,
          gas: gasAmount
        })
        .on('transactionHash', async (hash: any) => {
          callback.transactionHash(hash);
        })
        .on('receipt', function (receipt: any) {
          callback.receipt(receipt);
        })
        .on('confirmation', function (confirmationNumber: any, receipt: any) {
        })
        .on('error', (error: any) => {
          console.log("error: ", error)

          callback.receipt(error);
        })
        .catch((error: any) => {
          callback.error(error)
          console.log('%cfeature-web3.ts line:90 error', 'color: #007acc;', error);
        });
  }
};

export const checkContractAbi = (networkId: string, unit:string): any => {
  switch (networkId) {
    case "97":
    case "56":

      if(unit === 'XENO_NFT') return contractAbiERC721;
      return contractAbiERC721;
  }
};

export const selectContract = (itemNetwork:any, unit:string) => {
  let itemUint = itemNetwork.type.filter((value:any) => {
    return value.unitItem === unit;
  });
  return itemUint[0]?.addressContract;
};

export const getGasPrice = async (web3: any) => {
  try {
    const gasPrice = await web3?.eth.getGasPrice();
    return gasPrice;
  } catch (error) {
    console.log('run',error);
  }
};

