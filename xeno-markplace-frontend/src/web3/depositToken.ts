import contractAbiERC20USDT from "../constants/abi/usdt-contract-erc20.json";
import contractAbiERC20GXE from "../constants/abi/gxe-contract-erc20.json";
import contractAbiERC20UXE from "../constants/abi/uxe-contract-erc20.json";
import contractAbiBEP20BUSD from "../constants/abi/busd-contract-bep20.json";
import contractAbiBEP20GXE from "../constants/abi/gxe-contract-bep20.json";
import contractAbiBEP20UXE from "../constants/abi/uxe-contract-bep20.json";
import contractAbiBEP20USDT from "../constants/abi/usdt-contract-bep20.json";
import {tokenOfChainId} from "@constants/utils";

export interface SendToken {
  contractAddress: string,
  chainId: string,
  from?: string,
  to?: string,
  value?: number,
  gasPrice?: number,
  data?: string,

  [key:string]: any
}

export interface BalanceToken {
  from: string,
  unit: string
}

export interface StateSendTransaction {
  transactionHash: (hash: string) => void,
  receipt: (receipt: any) => void,
  [key:string]: any
}

export const balance = async (transaction: BalanceToken, web3Api: any) => {
  const contract = new web3Api.web3.eth.Contract(
    checkContractAbi(web3Api.chainID as string, transaction.unit),
    selectContract(web3Api.networkItem, transaction.unit)
  );
  const accounts = await web3Api.web3.eth.getAccounts();

  if (accounts.length > 0 && accounts[0] === transaction.from) {
    return contract.methods.balanceOf(transaction.from).call();
  }
}

/**
 * @description Send token USDT | ETH | BNB
 * @param transaction
 * @returns
 */
export const _deposit = async (transaction: SendToken, web3Api: any, callback: StateSendTransaction) => {
  switch (transaction?.unit) {
    case 'BUSD':
    case 'GXE':
    case 'UXE':
    case 'USDT':
      const chainId = transaction.chainId
      const usdtContract = new web3Api.web3.eth.Contract(
        checkContractAbi(chainId, transaction?.unit),
        transaction.contractAddress
      );
      const gasPrice = await getGasPrice(web3Api.web3);
      const balanceOfTokenType = await usdtContract.methods.balanceOf(transaction.from).call();
      const valueConvert = await convertWeiWithUnit(transaction?.unit as string, web3Api.web3, chainId, String(transaction.value));
      if (Number(balanceOfTokenType) < Number(valueConvert)) {
        callback.error({code: 'D0001'});
        return;
      }
      const gasAmount = await usdtContract.methods.transfer(transaction.to, web3Api.web3.utils.toWei(`${valueConvert}`, 'wei')).estimateGas({from: transaction.from});

      return usdtContract.methods.transfer(transaction.to, valueConvert)
        .send({
          from: transaction.from,
          gasPrice: gasPrice,
          gas: gasAmount
        })
        .on('transactionHash', async (hash: string) => {
          // console.log('transactionHash: ' , hash)
          callback.transactionHash(hash);
        })
        .on('receipt', function (receipt: any) {
          // console.log('receipt: ' , receipt)
          callback.receipt(receipt);
        })
        .on('confirmation', function (confirmationNumber: any, receipt: any) {
          // console.log('confirmationNumber: ' , confirmationNumber, receipt)

        })
        .on('error', (error: any) => {
          callback.error(error);
        })
        .catch((error: any) => {
          // console.log('%cfeature-web3.ts line:90 error', 'color: #007acc;', error);
          callback.error(error)
        });
  }
};

export const checkContractAbi = (networkId: string, unit:string): any => {
  switch (networkId) {
    case "97":
    case "56":
      if(unit === 'BUSD') return contractAbiBEP20BUSD;
      if(unit === 'USDT') return contractAbiBEP20USDT;
      if(unit === 'GXE') return contractAbiBEP20GXE;
      if(unit === 'UXE') return contractAbiBEP20UXE;
      return contractAbiBEP20BUSD;
    case "1":
    case "5":
      if(unit === 'USDT') return contractAbiERC20USDT;
      if(unit === 'GXE') return contractAbiERC20GXE;
      if(unit === 'UXE') return contractAbiERC20UXE;
      return contractAbiERC20USDT;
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

const getBalance = async (web3: any, address: string) => {
  try {
    const balance = await web3?.eth.getBalance(address);
    return balance;
  } catch (error) {
    console.log('run',error);
  }
};
/**
 * @description convert wei with token name
 * @param unit
 * @param web3Api
 * @param valueToken
 * @returns
 */
export const convertWeiWithUnit = async (unit: string, web3: any, chainId: string, valueToken: string) => {
  const token = tokenOfChainId(chainId, unit)
  if (token && token.convertUnit === "mwei") return await convertToMWei(web3, String(valueToken));
  if (token && token.convertUnit === "wei") return await convertToWei(web3, String(valueToken));
};

export const convertToWei = async (web3: any, value: string) => {
  try {
    const valueToWei = await web3?.utils.toWei(value, 'ether');
    return valueToWei;
  } catch (error) {
    console.log(error);
  }
};

export const convertToMWei = async (web3: any, value: string) => {
  try {
    const valueToMWei = await web3?.utils.toWei(value, 'mwei');
    return valueToMWei;
  } catch (error) {
    console.log(error);
  }
};
