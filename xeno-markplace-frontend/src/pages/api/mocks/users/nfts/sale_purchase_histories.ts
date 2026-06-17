import type {NextApiRequest, NextApiResponse} from 'next'

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (!req.headers.authorization) {
    return res.status(401).json({message: 'Unauthorized Access'})
  }

  res.status(200).json({
    "total":89,
    "page":1,
    "total_pages":3,
    "page_size":30,
    "data":[
      {
        "id":1151,
        "sale_name":"202211 NFT SALE",
        "amount":1000.0,
        "purchase_time":"2022-11-23T07:50:33+09:00",
        "token_code":"BUSD",
        "status":"SUCCESS",
        "payment_method":"CREDIT",
        "tx_hash":"o_6v5T1LMKSCCaRxEOuOB5Iw5",
        "network_chain_id":null
      },
      {
        "id":1150,
        "sale_name":"202211 NFT SALE",
        "amount":1000.0,
        "purchase_time":"2022-11-23T07:48:46+09:00",
        "token_code":"USDT",
        "status":"SUCCESS",
        "payment_method":"CRYPTO",
        "tx_hash":"0x4bdd9212de146dee4e6294207a32809a6361097904260a97023580bde6e421165",
        "network_chain_id":97
      },
      {
        "id":1149,
        "sale_name":"202211 NFT SALE",
        "amount":5000.0,
        "purchase_time":"2022-11-23T07:45:08+09:00",
        "token_code":"BUSD",
        "status":"SUCCESS",
        "payment_method":"CREDIT",
        "tx_hash":"o_ygQhMIZOQ5yW1cA0614YXw5",
        "network_chain_id":null
      },
      {
        "id":1148,
        "sale_name":"202211 NFT SALE",
        "amount":1000.0,
        "purchase_time":"2022-11-23T07:42:10+09:00",
        "token_code":"USDT",
        "status":"SUCCESS",
        "payment_method":"CRYPTO",
        "tx_hash":"0xabd2375cd6e70658a6c2c2d328034f7910ea60f7d53f4b0bdf2922cee21565d95",
        "network_chain_id":97
      },
      {
        "id":1147,
        "sale_name":"202211 NFT SALE",
        "amount":1000.0,
        "purchase_time":"2022-11-23T07:41:01+09:00",
        "token_code":"BUSD",
        "status":"SUCCESS",
        "payment_method":"CRYPTO",
        "tx_hash":"0x96009e43fe7d7b696213e1d141df1c1755c0b4c29eb2aa31404f6187c3323b3b5",
        "network_chain_id":97
      },
      {
        "id":1146,
        "sale_name":"202211 NFT SALE",
        "amount":1000.0,
        "purchase_time":"2022-11-23T07:39:34+09:00",
        "token_code":"USDT",
        "status":"SUCCESS",
        "payment_method":"CRYPTO",
        "tx_hash":"0x29c50a9f3e27f7159c3d8eb1b3e1377f45ba27c0c403e384d99a3ac7a8015fe75",
        "network_chain_id":97
      },
      {
        "id":1145,
        "sale_name":"202211 NFT SALE",
        "amount":1000.0,
        "purchase_time":"2022-11-23T07:38:19+09:00",
        "token_code":"USDT",
        "status":"SUCCESS",
        "payment_method":"CRYPTO",
        "tx_hash":"0x5645f7b891fb78e8bd162ff0eef363ac057a46b86f7b20a8b5841e1853da9be95",
        "network_chain_id":97
      },
      {
        "id":1144,
        "sale_name":"202211 NFT SALE",
        "amount":5000.0,
        "purchase_time":"2022-11-23T06:55:48+09:00",
        "token_code":"BUSD",
        "status":"SUCCESS",
        "payment_method":"CREDIT",
        "tx_hash":"o_v7Wd5G66R7eiK3mDjV63Yw5",
        "network_chain_id":null
      },
      {
        "id":1143,
        "sale_name":"202211 NFT SALE",
        "amount":5000.0,
        "purchase_time":"2022-11-23T06:54:17+09:00",
        "token_code":"BUSD",
        "status":"SUCCESS",
        "payment_method":"CRYPTO",
        "tx_hash":"0x6fda482223485a7f7fa4a0d0318cdb26bb5db20b1ea7ada45325abb2c42417bf5",
        "network_chain_id":97
      },
      {
        "id":1142,
        "sale_name":"202211 NFT SALE",
        "amount":5000.0,
        "purchase_time":"2022-11-23T06:53:43+09:00",
        "token_code":"BUSD",
        "status":"SUCCESS",
        "payment_method":"CREDIT",
        "tx_hash":"o_Dw_O63l-QviAhqsaAVXwVg5",
        "network_chain_id":null
      },
      {
        "id":1141,
        "sale_name":"202211 NFT SALE",
        "amount":5000.0,
        "purchase_time":"2022-11-23T06:52:08+09:00",
        "token_code":"BUSD",
        "status":"SUCCESS",
        "payment_method":"CREDIT",
        "tx_hash":"o_SoRu2IeMR9ykMEVq5rnE3w5",
        "network_chain_id":null
      },
      {
        "id":1140,
        "sale_name":"202211 NFT SALE",
        "amount":1000.0,
        "purchase_time":"2022-11-23T06:51:35+09:00",
        "token_code":"BUSD",
        "status":"SUCCESS",
        "payment_method":"CREDIT",
        "tx_hash":"o_JqRYvcQ-TpynOvvWwQqDKQ5",
        "network_chain_id":null
      },
      {
        "id":1139,
        "sale_name":"202211 NFT SALE",
        "amount":1000.0,
        "purchase_time":"2022-11-23T06:51:12+09:00",
        "token_code":"BUSD",
        "status":"SUCCESS",
        "payment_method":"CREDIT",
        "tx_hash":"o_i7XIkc_CTmmtu99nUoWcYQ5",
        "network_chain_id":null
      },
      {
        "id":1138,
        "sale_name":"202211 NFT SALE",
        "amount":1000.0,
        "purchase_time":"2022-11-23T06:50:06+09:00",
        "token_code":"BUSD",
        "status":"SUCCESS",
        "payment_method":"CREDIT",
        "tx_hash":"o_B5fh7P7NQjiIRTjRmzssjA5",
        "network_chain_id":null
      },
      {
        "id":1137,
        "sale_name":"202211 NFT SALE",
        "amount":1000.0,
        "purchase_time":"2022-11-23T06:47:25+09:00",
        "token_code":"BUSD",
        "status":"SUCCESS",
        "payment_method":"CREDIT",
        "tx_hash":"o_1esxJATQQBWC0sCr7Xh_Ig5",
        "network_chain_id":null
      },
      {
        "id":1136,
        "sale_name":"202211 NFT SALE",
        "amount":1000.0,
        "purchase_time":"2022-11-23T06:46:32+09:00",
        "token_code":"BUSD",
        "status":"SUCCESS",
        "payment_method":"CREDIT",
        "tx_hash":"o_mP09avAXRQqyQX7f0Ai5Dg5",
        "network_chain_id":null
      },
      {
        "id":1135,
        "sale_name":"202211 NFT SALE",
        "amount":1000.0,
        "purchase_time":"2022-11-23T06:42:38+09:00",
        "token_code":"BUSD",
        "status":"SUCCESS",
        "payment_method":"CREDIT",
        "tx_hash":"o_0BF962EIQa-gPUC3z3l_4w5",
        "network_chain_id":null
      },
      {
        "id":1134,
        "sale_name":"202211 NFT SALE",
        "amount":1000.0,
        "purchase_time":"2022-11-23T06:42:12+09:00",
        "token_code":"BUSD",
        "status":"SUCCESS",
        "payment_method":"CREDIT",
        "tx_hash":"o_70ln7draTU2yzMx9YlMa9w5",
        "network_chain_id":null
      },
      {
        "id":1133,
        "sale_name":"202211 NFT SALE",
        "amount":1000.0,
        "purchase_time":"2022-11-23T06:40:22+09:00",
        "token_code":"BUSD",
        "status":"SUCCESS",
        "payment_method":"CREDIT",
        "tx_hash":"o_-qHByuu_Qci0Uf169dUi2Q5",
        "network_chain_id":null
      },
      {
        "id":1132,
        "sale_name":"202211 NFT SALE",
        "amount":1000.0,
        "purchase_time":"2022-11-23T06:17:32+09:00",
        "token_code":"BUSD",
        "status":"SUCCESS",
        "payment_method":"CRYPTO",
        "tx_hash":"0x497a41b028a311d6276d80fd62a7fd5720ca5196b21d25d5583dab13e7d426665",
        "network_chain_id":97
      },
      {
        "id":1131,
        "sale_name":"202211 NFT SALE",
        "amount":1000.0,
        "purchase_time":"2022-11-23T06:01:15+09:00",
        "token_code":"BUSD",
        "status":"SUCCESS",
        "payment_method":"CREDIT",
        "tx_hash":"o_pY6iIlx0RsW86Mwdw3XerA5",
        "network_chain_id":null
      },
      {
        "id":1130,
        "sale_name":"202211 NFT SALE",
        "amount":1000.0,
        "purchase_time":"2022-11-23T05:59:22+09:00",
        "token_code":"BUSD",
        "status":"SUCCESS",
        "payment_method":"CRYPTO",
        "tx_hash":"0xded62e22716a913a7f699c6126d8773f10cd8b2f0a76db7af00f0827d7401f445",
        "network_chain_id":97
      },
      {
        "id":1129,
        "sale_name":"202211 NFT SALE",
        "amount":1000.0,
        "purchase_time":"2022-11-23T05:54:29+09:00",
        "token_code":"BUSD",
        "status":"SUCCESS",
        "payment_method":"CREDIT",
        "tx_hash":"o_FoEN0BILSL2HrawFH2V0qQ5",
        "network_chain_id":null
      },
      {
        "id":1128,
        "sale_name":"202211 NFT SALE",
        "amount":1000.0,
        "purchase_time":"2022-11-23T05:45:14+09:00",
        "token_code":"BUSD",
        "status":"SUCCESS",
        "payment_method":"CREDIT",
        "tx_hash":"o_BW4y6MaqRWyOUKQjzy1NZA5",
        "network_chain_id":null
      },
      {
        "id":1127,
        "sale_name":"202211 NFT SALE",
        "amount":5000.0,
        "purchase_time":"2022-11-23T05:44:11+09:00",
        "token_code":"BUSD",
        "status":"SUCCESS",
        "payment_method":"CREDIT",
        "tx_hash":"o_g_1RtTa4QvyqMHzrlIJwMw5",
        "network_chain_id":null
      },
      {
        "id":1126,
        "sale_name":"202211 NFT SALE",
        "amount":1000.0,
        "purchase_time":"2022-11-23T05:42:33+09:00",
        "token_code":"BUSD",
        "status":"SUCCESS",
        "payment_method":"CREDIT",
        "tx_hash":"o_1-8XDRlvTgayQ9t_QcGWuw5",
        "network_chain_id":null
      },
      {
        "id":1123,
        "sale_name":"202211 NFT SALE",
        "amount":5000.0,
        "purchase_time":"2022-11-23T05:40:30+09:00",
        "token_code":"BUSD",
        "status":"SUCCESS",
        "payment_method":"CREDIT",
        "tx_hash":"o_L_ABfHHdRNqhWEk2hLu--w5",
        "network_chain_id":null
      },
      {
        "id":1122,
        "sale_name":"202211 NFT SALE",
        "amount":1000.0,
        "purchase_time":"2022-11-23T05:39:31+09:00",
        "token_code":"BUSD",
        "status":"SUCCESS",
        "payment_method":"CREDIT",
        "tx_hash":"o_ATHvPOHVTBaZLpXqC65dBA5",
        "network_chain_id":null
      },
      {
        "id":1121,
        "sale_name":"202211 NFT SALE",
        "amount":1000.0,
        "purchase_time":"2022-11-23T05:38:37+09:00",
        "token_code":"BUSD",
        "status":"SUCCESS",
        "payment_method":"CREDIT",
        "tx_hash":"o_AXSwyg5iQteUoKn6lJ_rjA5",
        "network_chain_id":null
      },
      {
        "id":1120,
        "sale_name":"202211 NFT SALE",
        "amount":5000.0,
        "purchase_time":"2022-11-23T05:37:45+09:00",
        "token_code":"BUSD",
        "status":"SUCCESS",
        "payment_method":"CREDIT",
        "tx_hash":"o_wgVn_wowQZ-l8AnwrnY18w5",
        "network_chain_id":null
      }
    ]
  })
}
