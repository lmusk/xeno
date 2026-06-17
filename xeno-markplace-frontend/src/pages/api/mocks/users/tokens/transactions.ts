import type {NextApiRequest, NextApiResponse} from 'next'

export default function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (!req.headers.authorization) {
    return res.status(401).json({message: 'Unauthorized Access'})
  }

  res.status(200).json({
      "total": 16,
      "page": 1,
      "totalPages": 2,
      "pageSize": 10,
      "data": [
        {
          "division": "PURCHASE",
          "withdrawId": 40,
          "userId": "9a59827e0b4c47aa8d3f84d5decff3a3",
          "tokenId": 1,
          "amount": 10.019999999999999573674358543939888477325439453125,
          "txHash": "0x4457fa82ccac72ff26f28f9a71e87633cf7362fb2500e7014504b0d659c2cae2",
          "chainId": 97,
          "createdAt": "2023-04-09T23:22:07.177580+09:00",
          "jpyAmount": null,
          "status": "SUCCESS",
          "paymentMethod": "CRYPTO",
          "convertRate": 0.06171855137922092893187908657637308351695537567138671875,
          "tokenAmount": 32.5,
          "tokenSymbol": "GXE"
        },
        {
          "division": "PURCHASE",
          "withdrawId": 39,
          "userId": "9a59827e0b4c47aa8d3f84d5decff3a3",
          "tokenId": 4,
          "amount": 10,
          "txHash": null,
          "chainId": null,
          "createdAt": "2023-04-09T22:52:39.861592+09:00",
          "jpyAmount": 1322,
          "status": "SUCCESS",
          "paymentMethod": "CREDIT",
          "convertRate": null,
          "tokenAmount": null,
          "tokenSymbol": null
        },
        {
          "division": "USED",
          "withdrawId": 9,
          "userId": "9a59827e0b4c47aa8d3f84d5decff3a3",
          "tokenId": 4,
          "amount": 98,
          "createdAt": "2023-04-09T21:54:49.946331+09:00",
          "status": "SUCCESS"
        },
        {
          "division": "PURCHASE",
          "withdrawId": 34,
          "userId": "9a59827e0b4c47aa8d3f84d5decff3a3",
          "tokenId": 4,
          "amount": 10,
          "txHash": "0xaff9d7ac8710672d376255cb69eb4664d3df771b7dbc748f3e5833e1677f1a4d",
          "chainId": 97,
          "createdAt": "2023-04-09T17:29:06.542812+09:00",
          "jpyAmount": null,
          "status": "SUCCESS",
          "paymentMethod": "CRYPTO",
          "convertRate": null,
          "tokenAmount": 10,
          "tokenSymbol": "USDT"
        },
        {
          "division": "PURCHASE",
          "withdrawId": 33,
          "userId": "9a59827e0b4c47aa8d3f84d5decff3a3",
          "tokenId": 2,
          "amount": 12.019999999999999573674358543939888477325439453125,
          "txHash": "0xaaa9bba3faf24ccb08da4661219261d4c5b816516b9e0c12f6a19ccc994373d4",
          "chainId": 97,
          "createdAt": "2023-04-09T17:28:45.958131+09:00",
          "jpyAmount": null,
          "status": "SUCCESS",
          "paymentMethod": "CRYPTO",
          "convertRate": 0.0375409918447471568914153294826974160969257354736328125,
          "tokenAmount": 32.03999999999999914734871708787977695465087890625,
          "tokenSymbol": "UXE"
        },
        {
          "division": "PURCHASE",
          "withdrawId": 32,
          "userId": "9a59827e0b4c47aa8d3f84d5decff3a3",
          "tokenId": 1,
          "amount": 100.2900000000000062527760746888816356658935546875,
          "txHash": "0x4bb77982f2514eb8a942365d5c7bcf9215a0e397f5acf57a2d46f5f2736b2ca0",
          "chainId": 97,
          "createdAt": "2023-04-09T17:23:28.758438+09:00",
          "jpyAmount": null,
          "status": "SUCCESS",
          "paymentMethod": "CRYPTO",
          "convertRate": 0.061531995231480098029752667798675247468054294586181640625,
          "tokenAmount": 326,
          "tokenSymbol": "GXE"
        },
        {
          "division": "USED",
          "withdrawId": 5,
          "userId": "9a59827e0b4c47aa8d3f84d5decff3a3",
          "tokenId": 4,
          "amount": 10,
          "createdAt": "2023-04-09T09:06:54.834259+09:00",
          "status": "SUCCESS"
        },
        {
          "division": "PURCHASE",
          "withdrawId": 18,
          "userId": "9a59827e0b4c47aa8d3f84d5decff3a3",
          "tokenId": 4,
          "amount": 500,
          "txHash": null,
          "chainId": null,
          "createdAt": "2023-04-09T09:06:44.494252+09:00",
          "jpyAmount": 66078,
          "status": "SUCCESS",
          "paymentMethod": "CREDIT",
          "convertRate": null,
          "tokenAmount": null,
          "tokenSymbol": null
        },
        {
          "division": "PURCHASE",
          "withdrawId": 17,
          "userId": "9a59827e0b4c47aa8d3f84d5decff3a3",
          "tokenId": 4,
          "amount": 300,
          "txHash": null,
          "chainId": null,
          "createdAt": "2023-04-09T09:06:27.637064+09:00",
          "jpyAmount": 39647,
          "status": "SUCCESS",
          "paymentMethod": "CREDIT",
          "convertRate": null,
          "tokenAmount": null,
          "tokenSymbol": null
        },
        {
          "division": "PURCHASE",
          "withdrawId": 16,
          "userId": "9a59827e0b4c47aa8d3f84d5decff3a3",
          "tokenId": 2,
          "amount": 100,
          "txHash": null,
          "chainId": null,
          "createdAt": "2023-04-09T09:01:32.345835+09:00",
          "jpyAmount": 1322,
          "status": "SUCCESS",
          "paymentMethod": "CREDIT",
          "convertRate": null,
          "tokenAmount": null,
          "tokenSymbol": null
        }
      ]
    }
  )
}
