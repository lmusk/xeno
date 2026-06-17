import type { NextApiRequest, NextApiResponse } from "next";

export default function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method === "GET")
    return res.status(200).json(
      {
        "id": "af89c08b8efd43c0987c8b59fdd647ac",
        "game_user_id": "123",
        "wallet_address": "0xF4075C300ACF2742A318f4302D28871bB9179F5D",
        "email": "thang@3rtech.jp",
        "name": null,
        "login_enabled": true,
        "withdraw_enabled": true,
        "status": "ACTIVE",
        "gxe_partner": false,
        "official_account": false
      }
    );
  if (req.method === "PUT")
    return res.status(200).json({
      "wallet_address": "0xab77357342Cd39Dc135d68c5d8C826B5935Ddb16",
      "name": "name",
      "email": "xeno@localhost",
      "password": "xxxxxxxxxxxxxx"
    });
}
