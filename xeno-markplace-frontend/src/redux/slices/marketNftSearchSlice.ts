import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import {
  IMarketNFTArtParams,
  IMarketNFTCharacterParams, IMarketNFTCharmParams, IMarketNFTSkinParams,
  IMarketNFTWeaponParams, IItem, MarketNFTArt,
  MarketNFTCharacter, MarketNFTCharm,
  marketNftSearchApi, MarketNFTSkin, MarketNFTWeapon, IItemSkill, IItemSpecial, ICharmItem
} from "@api/marketNftSearchApi";
import { RootState } from "@redux/store";
import { InitialState, ReduxState } from "@api/common";
import { Paginate } from "@api/utils/common";
import { INFTType, NFTType } from "@constants/NFTType";

type MarketState = {
  nftCharacter: ReduxState<Paginate<MarketNFTCharacter>>,
  genesisNfts: ReduxState<Paginate<any>>,
  popularNfts: ReduxState<Paginate<any>>,
  nftWeapon: ReduxState<Paginate<MarketNFTWeapon>>,
  nftCharm: ReduxState<Paginate<MarketNFTCharm>>,
  nftArt: ReduxState<Paginate<MarketNFTArt>>,
  nftSkin: ReduxState<Paginate<MarketNFTSkin>>
  specialSkill: ReduxState<IItemSpecial[]>
  passiveSkills: ReduxState<IItem[]>
  series: ReduxState<ICharmItem[]>
  skillCard: ReduxState<IItem[]>
}

const initialState: MarketState = {
  nftCharacter: InitialState,
  genesisNfts: InitialState,
  popularNfts: InitialState,
  nftWeapon: InitialState,
  nftCharm: InitialState,
  nftArt: InitialState,
  nftSkin: InitialState,
  specialSkill: InitialState,
  passiveSkills: InitialState,
  series: InitialState,
  skillCard: InitialState
};

export const getGenesisNfts = createAsyncThunk<Paginate<any>, void>(
  "markets/nfts/characters/genesis",
  async (params) => {
    return await marketNftSearchApi.getMarketNFTCharacters({
      rarity: ["15", "14", "13", "12", "11", "20"],
      order: "-created_at",
      pageSize: 5,
      page: 1
    });
  }
);

export const getPopularNfts = createAsyncThunk<Paginate<any>, void>(
  "markets/nfts/characters/popular",
  async (params) => {
    return await marketNftSearchApi.getMarketNFTCharacters({
      rarity: ["1",  "21"],
      order: "-created_at",
      pageSize: 5,
      page: 1
    });
  }
);
export const getNftCharacters = createAsyncThunk<Paginate<MarketNFTCharacter>, IMarketNFTCharacterParams>(
  "markets/nfts/characters",
  async (payload: IMarketNFTCharacterParams) => await marketNftSearchApi.getMarketNFTCharacters(payload)
);

export const getSpecialSkill = createAsyncThunk<IItemSpecial[]>(
  "markets/nfts/characters/special/skill",
  async () => await marketNftSearchApi.getSpecialSkill()
);

export const getPassiveSkill = createAsyncThunk<IItem[]>(
  "markets/nfts/characters/passive/skill",
  async () => await marketNftSearchApi.getPassiveSkill()
);

export const getSkillCard = createAsyncThunk<IItem[]>(
  "markets/nfts/weapon/skill/card",
  async () => await marketNftSearchApi.getSkillCard()
);

export const getSeries = createAsyncThunk<ICharmItem[]>(
  "markets/nfts/series",
  async () => await marketNftSearchApi.getSeries()
);

export const getNftWeapons = createAsyncThunk<Paginate<MarketNFTWeapon>, IMarketNFTWeaponParams>(
  "markets/nfts/weapons",
  async (payload: IMarketNFTWeaponParams) => await marketNftSearchApi.getMarketNFTWeapons(payload)
);

export const getNftCharms = createAsyncThunk<Paginate<MarketNFTCharm>, IMarketNFTCharmParams>(
  "markets/nfts/charms",
  async (payload: IMarketNFTCharmParams) => await marketNftSearchApi.getMarketNFTCharms(payload)
);

export const getNftArts = createAsyncThunk<Paginate<MarketNFTArt>, IMarketNFTArtParams>(
  "/markets/nfts/nft-arts",
  async (payload: IMarketNFTArtParams) => await marketNftSearchApi.getMarketNFTArts(payload)
);

export const getNftSkins = createAsyncThunk<Paginate<MarketNFTSkin>, IMarketNFTSkinParams>(
  "/markets/nfts/skins",
  async (payload: IMarketNFTSkinParams) => await marketNftSearchApi.getMarketNFTSkins(payload)
);

const marketNftSearchSlice = createSlice({
  name: "marketNFTSearch",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getNftCharacters.pending, (state, action) => {
        state.nftCharacter.loading = true;
        state.nftCharacter.currentRequestId = action.meta.requestId;
      })
      .addCase(getNftCharacters.fulfilled, (state, { payload, ...action }) => {
        state.nftCharacter.error = false;
        state.nftCharacter.params = action.meta.arg;
        state.nftCharacter.loading = false;
        state.nftCharacter.data = payload;
      })
      .addCase(getNftCharacters.rejected, (state, { payload }) => {
        state.nftCharacter.loading = false;
        state.nftCharacter.error = true;
      })

      .addCase(getGenesisNfts.pending, (state, action) => {
        state.genesisNfts.data = undefined;
        state.genesisNfts.loading = true;
        state.genesisNfts.currentRequestId = action.meta.requestId;
      })
      .addCase(getGenesisNfts.fulfilled, (state, { payload, ...action }) => {
        state.genesisNfts.error = false;
        state.genesisNfts.params = action.meta.arg;
        state.genesisNfts.loading = false;
        state.genesisNfts.data = payload;
      })
      .addCase(getGenesisNfts.rejected, (state, { payload }) => {
        state.genesisNfts.loading = false;
        state.genesisNfts.error = true;
      })

      .addCase(getPopularNfts.pending, (state, action) => {
        state.popularNfts.data = undefined;
        state.popularNfts.loading = true;
        state.popularNfts.currentRequestId = action.meta.requestId;
      })
      .addCase(getPopularNfts.fulfilled, (state, { payload, ...action }) => {
        state.popularNfts.error = false;
        state.popularNfts.params = action.meta.arg;
        state.popularNfts.loading = false;
        state.popularNfts.data = payload;
      })
      .addCase(getPopularNfts.rejected, (state, { payload }) => {
        state.popularNfts.loading = false;
        state.popularNfts.error = true;
      })

      .addCase(getNftWeapons.pending, (state, action) => {
        state.nftWeapon.loading = true;
        state.nftWeapon.currentRequestId = action.meta.requestId;
      })
      .addCase(getNftWeapons.fulfilled, (state, { payload, ...action }) => {
        state.nftWeapon.error = false;
        state.nftWeapon.params = action.meta.arg;
        state.nftWeapon.loading = false;
        state.nftWeapon.data = payload;
      })
      .addCase(getNftWeapons.rejected, (state, { payload }) => {
        state.nftWeapon.loading = false;
        state.nftWeapon.error = true;
      })
      .addCase(getNftCharms.pending, (state, action) => {
        state.nftCharm.loading = true;
        state.nftCharm.currentRequestId = action.meta.requestId;
      })
      .addCase(getNftCharms.fulfilled, (state, { payload, ...action }) => {
        state.nftCharm.error = false;
        state.nftCharm.params = action.meta.arg;
        state.nftCharm.loading = false;
        state.nftCharm.data = payload;
      })
      .addCase(getNftCharms.rejected, (state, { payload }) => {
        state.nftCharm.loading = false;
        state.nftCharm.error = true;
      })
      .addCase(getNftArts.pending, (state, action) => {
        state.nftArt.loading = true;
        state.nftArt.currentRequestId = action.meta.requestId;
      })
      .addCase(getNftArts.fulfilled, (state, { payload, ...action }) => {
        state.nftArt.error = false;
        state.nftArt.params = action.meta.arg;
        state.nftArt.loading = false;
        state.nftArt.data = payload;
      })
      .addCase(getNftArts.rejected, (state, { payload }) => {
        state.nftArt.loading = false;
        state.nftArt.error = true;
      })
      .addCase(getNftSkins.pending, (state, action) => {
        state.nftSkin.loading = true;
        state.nftSkin.currentRequestId = action.meta.requestId;
      })
      .addCase(getNftSkins.fulfilled, (state, { payload, ...action }) => {
        state.nftSkin.error = false;
        state.nftSkin.params = action.meta.arg;
        state.nftSkin.loading = false;
        state.nftSkin.data = payload;
      })
      .addCase(getNftSkins.rejected, (state, { payload }) => {
        state.nftSkin.loading = false;
        state.nftSkin.error = true;
      })
      .addCase(getSpecialSkill.pending, (state, action) => {
        state.specialSkill.loading = true;
        state.specialSkill.currentRequestId = action.meta.requestId;
      })
      .addCase(getSpecialSkill.fulfilled, (state, { payload, ...action }) => {
        state.specialSkill.error = false;
        state.specialSkill.params = action.meta.arg;
        state.specialSkill.loading = false;
        state.specialSkill.data = payload;
      })
      .addCase(getSpecialSkill.rejected, (state, { payload }) => {
        state.specialSkill.loading = false;
        state.specialSkill.error = true;
      })
      .addCase(getPassiveSkill.pending, (state, action) => {
        state.passiveSkills.data = undefined;
        state.passiveSkills.loading = true;
        state.passiveSkills.currentRequestId = action.meta.requestId;
      })
      .addCase(getPassiveSkill.fulfilled, (state, { payload, ...action }) => {
        state.passiveSkills.error = false;
        state.passiveSkills.params = action.meta.arg;
        state.passiveSkills.loading = false;
        state.passiveSkills.data = payload;
      })
      .addCase(getPassiveSkill.rejected, (state, { payload }) => {
        state.passiveSkills.loading = false;
        state.passiveSkills.error = true;
      })
      .addCase(getSeries.pending, (state, action) => {
        state.series.loading = true;
        state.series.currentRequestId = action.meta.requestId;
      })
      .addCase(getSeries.fulfilled, (state, { payload, ...action }) => {
        state.series.error = false;
        state.series.params = action.meta.arg;
        state.series.loading = false;
        state.series.data = payload;
      })
      .addCase(getSeries.rejected, (state, { payload }) => {
        state.series.loading = false;
        state.series.error = true;
      })
      .addCase(getSkillCard.pending, (state, action) => {
        state.skillCard.loading = true;
        state.skillCard.currentRequestId = action.meta.requestId;
      })
      .addCase(getSkillCard.fulfilled, (state, { payload, ...action }) => {
        state.skillCard.error = false;
        state.skillCard.params = action.meta.arg;
        state.skillCard.loading = false;
        state.skillCard.data = payload;
      })
      .addCase(getSkillCard.rejected, (state, { payload }) => {
        state.skillCard.loading = false;
        state.skillCard.error = true;
      });
  }
});

export const selectMarketNftCharacters = (state: RootState) => state.marketNftSearch.nftCharacter;
export const selectGenesisNfts = (state: RootState) => state.marketNftSearch.genesisNfts;
export const selectPopularNfts = (state: RootState) => state.marketNftSearch.popularNfts;
export const selectMarketNftWeapons = (state: RootState) => state.marketNftSearch.nftWeapon;
export const selectMarketNftCharms = (state: RootState) => state.marketNftSearch.nftCharm;
export const selectMarketNftArts = (state: RootState) => state.marketNftSearch.nftArt;
export const selectMarketNftSkins = (state: RootState) => state.marketNftSearch.nftSkin;
export const selectSpecialSkill = (state: RootState) => state.marketNftSearch.specialSkill;
export const selectPassiveSkill = (state: RootState) => state.marketNftSearch.passiveSkills;
export const selectSeries = (state: RootState) => state.marketNftSearch.series;
export const selectSkillCard = (state: RootState) => state.marketNftSearch.skillCard;

export default marketNftSearchSlice.reducer;
