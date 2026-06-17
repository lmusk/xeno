from typing import Literal
from apps.portal_api.models import *
from django.core.exceptions import ObjectDoesNotExist
from django.core.cache import cache
from django.db.models import Q
from datetime import datetime
from zoneinfo import ZoneInfo
import re


CACHE_TIME = 60 * 15  # 10min


def get_character(reference_id: int):
    cache_key = 'get_character:' + str(reference_id)
    data = cache.get(cache_key)
    if data is not None:
        return data

    unit_nft = XenoNFT_NFTUnitT.objects.get(
        pk=reference_id, delete_flg=False)
    unit = XenoMaster_UnitM.objects.get(
        pk=unit_nft.unit_id, delete_flg=False)
    passiveM_mapping = get_passiveM('pk', [
        unit_nft.passive_id_1,
        unit_nft.passive_id_2
    ])
    passive1 = passiveM_mapping.filter(pk=unit_nft.passive_id_1).first()
    passive2 = passiveM_mapping.filter(pk=unit_nft.passive_id_2).first()

    # skill_card_list = XenoMaster_SkillCardM.objects.filter(
    #     unit_class=unit.unit_class, rarity__lt=100, delete_flg=False, release_flg=True)

    special_skill = XenoMaster_SkillCardVariationM.objects.get(
        skill_card_id=unit_nft.special_card_id, delete_flg=False)

    # message取得    
    message_mapping = get_message([
        special_skill.name_key,
        special_skill.description_key,
        passive1.name_key,
        passive1.description_key,
        passive2.name_key,
        passive2.description_key])

    # skill_cards = []
    # for skill_card in skill_card_list:
    #     skill_card_valiation = XenoMaster_SkillCardVariationM.objects.get(
    #         skill_card_id=skill_card.skill_card_id, VariationType=0, delete_flg=False)
    #     message_sc = XenoMaster_MessageM.objects.get(
    #         search_key=skill_card_valiation.name_key, delete_flg=False)
    #     description_sc = XenoMaster_MessageM.objects.get(
	#         search_key=skill_card_valiation.description_key, delete_flg=False)
    #     skill_cards.append({
    #         'skill_card_id': skill_card.skill_card_id,
    #         'unit_class': unit.unit_class,
    #         'const': skill_card_valiation.cost,
    #         'name_jp': message_sc['text_jp'],
    #         'name_en': message_sc['text_en'],
    #         'name_ar': message_sc['text_ar'],
    #         'description_name_jp': __replace_detail_params(skill_card.skill_card_id, description_sc['text_jp'], 1, 'jp'),
    #         'description_name_en': __replace_detail_params(skill_card.skill_card_id, description_sc['text_en'], 1, 'en'),
    #         'description_name_ar': __replace_detail_params(skill_card.skill_card_id, description_sc['text_ar'], 1, 'ar'),
    #     })

    message_sp = message_mapping.get(special_skill.name_key, {})
    description_sp = message_mapping.get(special_skill.description_key, {})
    message_p1 = message_mapping.get(passive1.name_key, {})
    description_p1 = message_mapping.get(passive1.description_key, {})
    message_p2 = message_mapping.get(passive2.name_key, {})
    description_p2 = message_mapping.get(passive2.description_key, {})
    data = {
        'nft_unit_id': reference_id,
        'serial_id': unit_nft.serial_id,
        'level': unit_nft.level,
        'rarity': unit_nft.rarity,
        'collaboration': 'GSS' if unit_nft.rarity == 20 else None,
        'class': unit.unit_class,
        'class_description': '',  # DBにはないがレスポンスの仕様にはあるので入れておく
        'hp': unit_nft.hp,
        'attack': unit_nft.attack,
        'speed': unit_nft.speed,
        'earn_level': unit_nft.earn_level,
        'earn': unit_nft.earn,
        'potential': (unit_nft.get_token / unit.token_limit) if unit.token_limit else 0,
        'get_token': unit_nft.get_token,
        'token_limit': unit.token_limit,
        'special_skill': {
            'special_card_id': unit_nft.special_card_id,
            'name_jp': message_sp['text_jp'],
            'name_en': message_sp['text_en'],
            'name_ar': message_sp['text_ar'],
            'special_level': unit_nft.special_level,
            'cost': special_skill.cost,
            'description_jp': __replace_detail_params(unit_nft.special_card_id, description_sp['text_jp'], unit_nft.special_level, 'jp'),
            'description_en': __replace_detail_params(unit_nft.special_card_id, description_sp['text_en'], unit_nft.special_level, 'en'),
            'description_ar': __replace_detail_params(unit_nft.special_card_id, description_sp['text_ar'], unit_nft.special_level, 'ar'),
        },
        'passive_level1': unit_nft.passive_id_1_level,
        'passive_level2': unit_nft.passive_id_2_level,
        'passive_skill1': {
            'passive_id': passive1.passive_id,
            'name_jp': message_p1['text_jp'],
            'name_en': message_p1['text_en'],
            'name_ar': message_p1['text_ar'],
            'description_jp': __replace_passive_detail_params(unit_nft.passive_id_1, unit_nft.passive_id_1_level, description_p1['text_jp']),
            'description_en': __replace_passive_detail_params(unit_nft.passive_id_1, unit_nft.passive_id_1_level, description_p1['text_en']),
            'description_ar': __replace_passive_detail_params(unit_nft.passive_id_1, unit_nft.passive_id_1_level, description_p1['text_ar']),
        },
        'passive_skill2': {
            'passive_id': passive2.passive_id,
            'name_jp': message_p2['text_jp'],
            'name_en': message_p2['text_en'],
            'name_ar': message_p2['text_ar'],
            'description_jp': __replace_passive_detail_params(unit_nft.passive_id_2, unit_nft.passive_id_2_level, description_p2['text_jp']),
            'description_en': __replace_passive_detail_params(unit_nft.passive_id_2, unit_nft.passive_id_2_level, description_p2['text_en']),
            'description_ar': __replace_passive_detail_params(unit_nft.passive_id_2, unit_nft.passive_id_2_level, description_p2['text_ar']),
        },
        'g_passive_unit': unit.g_passive,
        'g_passive_unit_t': unit_nft.g_passive,
        'passive_reroll_count': unit_nft.passive_reroll_count,
        # 'skill_cards': skill_cards,
        'cached_at': datetime.now(ZoneInfo('Asia/Tokyo'))
    }

    cache.set(cache_key, data, CACHE_TIME)

    return data


def get_weapon(reference_id: int):
    cache_key = 'get_weapon:' + str(reference_id)
    data = cache.get(cache_key)
    if data is not None:
        return data

    weapon_nft = XenoNFT_NFTWeaponT.objects.get(
        pk=reference_id, delete_flg=False)

    weapon = XenoMaster_WeaponM.objects.get(
        pk=weapon_nft.weapon_id, release_flg=True, delete_flg=False)
    
    # message取得
    message_mapping = get_message([weapon.name_key])
    messagew = message_mapping.get(weapon.name_key, {})

    rarity_weapons = XenoMaster_WeaponM.objects.filter(
        rarity_up_group=weapon.rarity_up_group, release_flg=True, delete_flg=False).order_by('rarity')

    rarity_effects = []

    for rarity_weapon in rarity_weapons:
        effects = []
        try:
            weapon_fix_passives = XenoMaster_WeaponFixPassiveM.objects.filter(
                weapon_id=rarity_weapon.weapon_id, delete_flg=False)
            for weapon_fix_passive in weapon_fix_passives:
                passive = XenoMaster_PassiveM.objects.get(
                    passive_id=weapon_fix_passive.passive_id, delete_flg=False)
                
                # message取得
                message_mapping_2 = get_message([
                    passive.name_key,
                    passive.description_key])

                message_p = message_mapping_2.get(passive.name_key, {})
                description_p = message_mapping_2.get(passive.description_key, {})

                effects.append({
                    'rarity': rarity_weapon.rarity,
                    'name_jp': message_p['text_jp'],
                    'name_en': message_p['text_en'],
                    'name_ar': message_p['text_ar'],
                    'description_jp': f'{__replace_weapon_passive_detail_params(weapon_fix_passive.passive_lv, description_p["text_jp"])}',
                    'description_en': f'{__replace_weapon_passive_detail_params(weapon_fix_passive.passive_lv, description_p["text_en"])}',
                    'description_ar': f'{__replace_weapon_passive_detail_params(weapon_fix_passive.passive_lv, description_p["text_ar"])}',
                })
        except ObjectDoesNotExist:
            pass

        rarity_effects.append(effects)

    data = {
        'nft_weapon_id': reference_id,
        'name_jp': messagew['text_jp'],
        'name_en': messagew['text_en'],
        'name_ar': messagew['text_ar'],
        'rarity': weapon_nft.rarity,
        'class': weapon.unit_class,
        'effects': rarity_effects,
        'cached_at': datetime.now(ZoneInfo('Asia/Tokyo'))
    }

    cache.set(cache_key, data, CACHE_TIME)

    return data


def get_charm(reference_id: int):
    cache_key = 'get_charm:' + str(reference_id)
    data = cache.get(cache_key)
    if data is not None:
        return data

    charm_nft = XenoNFT_NFTCharmT.objects.get(
        pk=reference_id, delete_flg=False)

    charm = XenoMaster_CharmM.objects.get(
        pk=charm_nft.charm_id, delete_flg=False)

    try:
        charm_set = XenoMaster_CharmSetM.objects.get(
            charm_set_id=charm.charm_set_id, delete_flg=False)
        
        passiveM_mapping = get_passiveM('passive_id', [
            # charm_set.one_set_passive_id,
            charm_set.two_set_passive_id,
            charm_set.three_set_passive_id
        ])
        # passive1 = passiveM_mapping.filter(passive_id=charm_set.one_set_passive_id).first()
        passive2 = passiveM_mapping.filter(passive_id=charm_set.two_set_passive_id).first()
        passive3 = passiveM_mapping.filter(passive_id=charm_set.three_set_passive_id).first()

        message_mapping = get_message([
            charm_set.name_key,
            # passive1.name_key,
            # passive1.description_key,
            passive2.name_key,
            passive2.description_key,
            passive3.name_key,
            passive3.description_key])

        message_cs = message_mapping.get(charm_set.name_key, {})
        # message_p1 = message_mapping.get(passive1.name_key, {})
        # description_p1 = message_mapping.get(passive1.description_key, {})
        message_p2 = message_mapping.get(passive2.name_key, {})
        description_p2 = message_mapping.get(passive2.description_key, {})
        message_p3 = message_mapping.get(passive3.name_key, {})
        description_p3 = message_mapping.get(passive3.description_key, {})

        series = {
            'name_jp': message_cs['text_jp'],
            'name_en': message_cs['text_en'],
            'name_ar': message_cs['text_ar'],
            # 'passive1': {
            #     'name_jp': message_p1['text_jp'],
            #     'name_en': message_p1['text_en'],
            #     'name_ar': message_p1['text_ar'],
            #     'description_jp': description_p1['text_jp'],
            #     'description_en': description_p1['text_en'],
            #     'description_ar': description_p1['text_ar'],
            # } if passive1 else None,
            'passive2': {
                'name_jp': message_p2['text_jp'],
                'name_en': message_p2['text_en'],
                'name_ar': message_p2['text_ar'],
                'description_jp': description_p2['text_jp'],
                'description_en': description_p2['text_en'],
                'description_ar': description_p2['text_ar'],
            } if passive2 else None,
            'passive3': {
                'name_jp': message_p3['text_jp'],
                'name_en': message_p3['text_en'],
                'name_ar': message_p3['text_ar'],
                'description_jp': description_p3['text_jp'],
                'description_en': description_p3['text_en'],
                'description_ar': description_p3['text_ar'],
            } if passive3 else None,
        }
    except XenoMaster_CharmSetM.DoesNotExist:
        charm_set = None
        series = None

    rarities = XenoMaster_CharmM.objects.filter(
        rarity_up_group=charm.rarity_up_group, delete_flg=False).order_by('rarity')

    effects = []
    for rarity in rarities:
        passive = XenoMaster_PassiveM.objects.get(
            passive_id=rarity.passive_id, delete_flg=False)
        message_mapping = get_message([passive.description_key])
        description_p = message_mapping.get(passive.description_key, {})
        effects.append({
            'description_jp': description_p['text_jp'],
            'description_en': description_p['text_en'],
            'description_ar': description_p['text_ar'],
        })

    passiveM_mapping = get_passiveM('passive_id', [
        charm_set.two_set_passive_id,
        charm_set.three_set_passive_id
    ])
    set_effect_2 = passiveM_mapping.filter(passive_id=charm_set.two_set_passive_id)
    set_effect_3 = passiveM_mapping.filter(passive_id=charm_set.three_set_passive_id)

    set_effects = []
    if set_effect_2.exists():
        set_effect = set_effect_2.first()
        message_mapping = get_message([
            set_effect.name_key,
            set_effect.description_key])
        message_se2 = message_mapping.get(set_effect.name_key, {})
        description_se2 = message_mapping.get(set_effect.description_key, {})
        set_effects.append({
            'name_jp': message_se2['text_jp'],
            'name_en': message_se2['text_en'],
            'name_ar': message_se2['text_ar'],
            'description_jp': description_se2['text_jp'],
            'description_en': description_se2['text_en'],
            'description_ar': description_se2['text_ar'],
        })
    if set_effect_3.exists():
        set_effect = set_effect_3.first()
        message_mapping = get_message([
            set_effect.name_key,
            set_effect.description_key])
        message_se3 = message_mapping.get(set_effect.name_key, {})
        description_se3 = message_mapping.get(set_effect.description_key, {})
        set_effects.append({
            'name_jp': message_se3['text_jp'],
            'name_en': message_se3['text_en'],
            'name_ar': message_se3['text_ar'],
            'description_jp': description_se3['text_jp'],
            'description_en': description_se3['text_en'],
            'description_ar': description_se3['text_ar'],
        })

    message_mapping = get_message([charm.name_key])
    messagec = message_mapping.get(charm.name_key, {})
    data = {
        'nft_charm_id': reference_id,
        'name_jp': messagec['text_jp'],
        'name_en': messagec['text_en'],
        'name_ar': messagec['text_ar'],
        'rarity': charm_nft.rarity,
        'parts': charm.charm_kind,
        'series': series,
        'effects': effects,
        'set_effects': set_effects,
        'cached_at': datetime.now(ZoneInfo('Asia/Tokyo'))
    }

    cache.set(cache_key, data, CACHE_TIME)

    return data


def get_nft_art(reference_id: int):
    cache_key = 'get_nft_art:' + str(reference_id)
    data = cache.get(cache_key)
    if data is not None:
        return data

    nft_art_nft = XenoNFT_NFTArtT.objects.get(
        pk=reference_id, delete_flg=False)

    nft_art = XenoMaster_NFTArtM.objects.get(
        pk=nft_art_nft.art_id, delete_flg=False)

    data = {
        'nft_art_id': nft_art.nft_art_id,
        'name': nft_art.name,
        'rarity': nft_art.rarity,
        'head': nft_art.head,
        'eye': nft_art.eye,
        'face': nft_art.face,
        'limited': nft_art.limited,
        'cached_at': datetime.now(ZoneInfo('Asia/Tokyo'))
    }

    cache.set(cache_key, data, CACHE_TIME)

    return data


def __replace_detail_params(skill_card_id: int, detail: str, level: int, lang: Literal['jp'] | Literal['en']):
    while result := re.search('{(\d+)(?::([^}]+))?}(%)?', detail):
        effect_order, opt, percent = result.groups()
        try:
            eff = XenoMaster_SkillCardEffM.objects.get(
                bind_skill_card_Id=skill_card_id, delete_flg=False, effect_order=effect_order)
            skill_card_growth = XenoMaster_SkillCardGrowthM.objects.get(
                group_id=eff.skill_card_growth_group_id, level=level)
        except ObjectDoesNotExist:
            return detail

        additional_value = eff.additional_value_card_lv * \
            skill_card_growth.card_lv_table_id

        # print(f'skill_card_id={skill_card_id}')
        # print(f'  level={level}')
        # print(f'  additional_value_card_lv={eff.additional_value_card_lv}')
        # print(f'  card_lv_table_id={skill_card_growth.card_lv_table_id}')
        # print(f'  additional_value={additional_value}\n')

        if opt is None:
            # print(f'変換前 = {detail}')
            if eff.effect_type == 7:  # バフ
                if eff.buff_strength_type == 0:
                    if percent:
                        value = (eff.buff_strength + additional_value) / 10
                        value = str(
                            int(value) if value.is_integer() else value)
                    else:
                        value = str(eff.buff_strength + additional_value)
                else:
                    value = (eff.buff_strength + additional_value) / 1000
                    value = str(int(value) if value.is_integer() else value)
            else:
                value = str(eff.effect_value + additional_value)

            detail = detail.replace('{%s}' % effect_order, value, 1)
            # print(f'変換後 = {detail}')
        elif opt.startswith('summon.'):
            summon_unit = XenoMaster_SummonUnitM.objects.get(
                summon_unit_id=eff.summon_unit_id, delete_flg=False)

            # TODO 封数レコードあるので、ひとまず最初のデータのみを取得するようにしている
            skill_card_valiation = XenoMaster_SkillCardVariationM.objects.filter(
                skill_card_id=summon_unit.active_skillI_id, VariationType=0, delete_flg=False).first()

            unit = XenoMaster_UnitM.objects.get(pk=eff.summon_unit_id)
            unit_level_growth = XenoMaster_UnitLevelGrowthM.objects.get(
                group_id=unit.level_growth_group_id, level=1, delete_flg=False)

            if opt == 'summon.hp':
                detail = detail.replace(
                    '{%s:summon.hp}' % effect_order, str(unit_level_growth.hp), 1)
            elif opt == 'summon.card':
                detail = detail.replace(
                    '{%s:summon.card}' % effect_order, skill_card_valiation.description_jp if lang == 'jp' else skill_card_valiation.description_en, 1)
                detail = __replace_detail_params(
                    summon_unit.active_skillI_id, detail, level, lang)
            else:
                break
        elif opt.startswith('correction'):
            if opt == 'correction.calc':
                value = eff.correction_param_1 / 1000 * eff.effect_value
                value = int(value) if value.is_integer() else value
                # print(f'correction.calc 変換前 = {detail}')
                detail = detail.replace(
                    '{%s:correction.calc}' % effect_order, str(value), 1)
                # print(f'correction.calc 変換後 = {detail}')
            else:
                break
        else:
            break

    return detail


def __replace_passive_detail_params(passive_id: int, passive_level: int, detail: str):
    while result := re.search('{(\d+)(?::([^}]+))?}(%)?', detail):
        index, opt, percent = result.groups()
        try:
            if passive_level == 0:
                passive_level = 1
            passiveEff = XenoMaster_PassiveEffM.objects.get(
                bind_passive_id=passive_id, level=passive_level, delete_flg=False)
        except XenoMaster_PassiveEffM.DoesNotExist as e:
            print(e)
            return detail

        if opt is None:
            buff_strength = passiveEff.buff_strength

            if percent:
                buff_strength /= 10
                buff_strength = int(
                    buff_strength) if buff_strength.is_integer() else buff_strength

            # print(f'変換前 = {detail}')
            detail = detail.replace('{%s}' % index, str(buff_strength), 1)
            # print(f'変換後 = {detail}')
        else:
            # 現在 {0:XXX} のXXXの部分はない想定
            break

    return detail


def __replace_weapon_passive_detail_params(passive_level: int, detail: str):
    while result := re.search('{(\d+)(?::([^}]+))?}(%)?', detail):
        index, opt, percent = result.groups()

        if opt is None:
            if percent:
                # print(f'変換前 = {detail}')
                detail = detail.replace(
                    '{%s}' % index, str(passive_level * 4))
                # print(f'変換後 = {detail}')
            else:
                # 現在 {0}% 以外はない想定
                break
        else:
            # 現在 {0:XXX} のXXXの部分はない想定
            break

    return detail


def get_passiveM(id_name: str, ids: []):
    # passiveM取得
    q_objects = Q()
    if id_name is 'passive_id':
        for id in ids:
            q_objects |= Q(passive_id=id)
    elif id_name is 'pk':
        for id in ids:
            q_objects |= Q(pk=id)
    return XenoMaster_PassiveM.objects.filter(
        q_objects, delete_flg=False)
    

def get_message(search_keys: []):
    # message取得
    message_data = XenoMaster_MessageM.objects.filter(
        search_key__in=search_keys, delete_flg=False
    ).values('search_key', 'text_jp', 'text_en', 'text_ar')
    # データを辞書にマップ
    message_mapping = {}
    for item in message_data:
        message_mapping[item['search_key']] = {
            'text_jp': item['text_jp'],
            'text_en': item['text_en'],
            'text_ar': item['text_ar'],
    }
    return message_mapping

