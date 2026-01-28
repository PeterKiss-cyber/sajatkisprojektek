import { Component } from '@angular/core';

interface Champion {
  kNev: string;
  kep:string;
}

@Component({
  selector: 'app-generalas',
  standalone: false,
  templateUrl: './generalas.html',
  styleUrl: './generalas.css'
})


export class Generalas {
  valasztottSzerep: string = "valasz";
  valasztottChampion: Champion | null = null;
  championTombok= new Map<string, Champion[]>([
  ['jg',[
    {kNev:"Warwick" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Warwick_4.jpg" },
    {kNev:"Zed" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Zed_1.jpg" },
    {kNev:"Xin Zhao" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/XinZhao_3.jpg" },
    {kNev:"Evelynn" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Evelynn_5.jpg" },
    {kNev:"Volibear" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Volibear_6.jpg" },
    {kNev:"Amumu" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Amumu_2.jpg" },
    {kNev:"Lee Sin" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/LeeSin_2.jpg" },
    {kNev:"Nidalee" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Nidalee_2.jpg" },
    {kNev:"Master Yi" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/MasterYi_2.jpg" },
    {kNev:"Shyvana" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Shyvana_2.jpg" },
    {kNev:"Kha'Zix" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Khazix_4.jpg" },
    {kNev:"Sejuani" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Sejuani_4.jpg" },
    {kNev:"Diana" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Diana_1.jpg" },
    {kNev:"Talon" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Talon_3.jpg" },
    {kNev:"Graves" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Graves_3.jpg" },
    {kNev:"Kayn" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Kayn_2.jpg" },
    {kNev:"Kindred" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Kindred_2.jpg" },
    {kNev:"Udyr" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Udyr_2.jpg" },
    {kNev:"Ekko" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Ekko_3.jpg" },
    {kNev:"Pantheon" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Pantheon_4.jpg" },
    {kNev:"Nunu és Willump" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Nunu_5.jpg" },
    {kNev:"Shaco (Meg vicceltelek!)" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Shaco_3.jpg" },
    {kNev:"Wukong" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/MonkeyKing_5.jpg" },
    {kNev:"Rammus" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Rammus_2.jpg" },
    {kNev:"Lillia" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Lillia_1.jpg" },
    {kNev:"Viego" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Viego_1.jpg" },
    {kNev:"Nocturne" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Nocturne_1.jpg" },
    {kNev:"Vi" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Vi_1.jpg" },
    {kNev:"Fiddlesticks" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Fiddlesticks_1.jpg" },
    {kNev:"Zac" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Zac_1.jpg" },
    {kNev:"Skarner" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Skarner_1.jpg" },
    {kNev:"IV.Jarvan" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/JarvanIV_1.jpg" },
    {kNev:"Bel'Veth" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Belveth_1.jpg" },
    {kNev:"Elise" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Elise_1.jpg" },
    {kNev:"Karthus" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Karthus_1.jpg" },
    {kNev:"Trundle" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Trundle_3.jpg" },
    {kNev:"Hecarim" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Hecarim_2.jpg" },
    {kNev:"Rek'Sai" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/RekSai_1.jpg" },
    {kNev:"Ivern" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Ivern_1.jpg" },
    {kNev:"Rengar" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Rengar_1.jpg" },
    {kNev:"Naafiri" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Naafiri_1.jpg" },
    {kNev:"Briar" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Briar_1.jpg" },
    {kNev:"Fortuna istennő kegyeibe fogadott. Válassz amit szeretnél! " ,kep:"https://nexus.leagueoflegends.com/wp-content/uploads/2018/01/LOL_CMS_174_Article_01_t8x868n8r33v8vdjws23.jpg"}
  ]],

  ['top',[
    {kNev:"Warwick" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Warwick_6.jpg" },
    {kNev:"Yasuo" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Yasuo_3.jpg" },
    {kNev:"Quinn" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Quinn_1.jpg" },
    {kNev:"Illaoi" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Illaoi_1.jpg" },
    {kNev:"Volibear" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Volibear_9.jpg" },
    {kNev:"Jax" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Jax_1.jpg" },
    {kNev:"Sett" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Sett_1.jpg" },
    {kNev:"Teemo(Nincs lelked!)" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Teemo_6.jpg" },
    {kNev:"Mordekaiser" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Mordekaiser_1.jpg" },
    {kNev:"Shen" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Shen_1.jpg" },
    {kNev:"Nasus(Susan!)" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Nasus_3.jpg" },
    {kNev:"Riven", kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Riven_1.jpg" },
    {kNev:"Garen (DEMACIA!)" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Garen_1.jpg" },
    {kNev:"Ornn" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Ornn_1.jpg" },
    {kNev:"Cho'Gath" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Chogath_1.jpg" },
    {kNev:"Jayce" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Jayce_1.jpg" },
    {kNev:"Gnar" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Gnar_1.jpg" },
    {kNev:"Tryndamere" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Tryndamere_5.jpg" },
    {kNev:"Malphite" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Malphite_4.jpg" },
    {kNev:"Dr.Mundo" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/DrMundo_1.jpg" },
    {kNev:"Yone (Yon nagy szarba vagy!)" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Yone_1.jpg" },
    {kNev:"Kayle" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Kayle_1.jpg" },
    {kNev:"K'Sante" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/KSante_1.jpg" },
    {kNev:"Darius" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Darius_1.jpg" },
    {kNev:"Vladimir" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Vladimir_2.jpg" },
    {kNev:"Irelia" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Irelia_3.jpg" },
    {kNev:"Gwen" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Gwen_1.jpg" },
    {kNev:"Poppy" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Poppy_5.jpg" },
    {kNev:"Sion" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Sion_1.jpg" },
    {kNev:"Aatrox" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Aatrox_1.jpg" },
    {kNev:"Pantheon" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Pantheon_3.jpg" },
    {kNev:"Urgot" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Urgot_1.jpg" },
    {kNev:"Renekton" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Renekton_1.jpg" },
    {kNev:"Fiora" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Fiora_1.jpg" },
    {kNev:"Yorick" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Yorick_1.jpg" },
    {kNev:"Trundle" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Trundle_1.jpg" },
    {kNev:"Heimerdinger" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Heimerdinger_1.jpg" },
    {kNev:"Kled" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Kled_1.jpg" },
    {kNev:"Rumble" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Rumble_1.jpg" },
    {kNev:"Singed" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Singed_1.jpg" },
    {kNev:"Olaf" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Olaf_1.jpg" },
    {kNev:"Gangplank" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Gangplank_1.jpg" },
    {kNev:"Kennen" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Kennen_1.jpg" },
    {kNev:"Camille" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Camille_1.jpg" },
    {kNev:"Gragas" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Gragas_1.jpg" },
    {kNev:"Ambessa" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Ambessa_1.jpg" },
    {kNev:"Fortuna istennő kegyeibe fogadott. Válassz amit szeretnél! " ,kep:"https://nexus.leagueoflegends.com/wp-content/uploads/2018/01/LOL_CMS_174_Article_01_t8x868n8r33v8vdjws23.jpg"}
  ]],

  ['mid',[
    {kNev:"Ahri" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Ahri_5.jpg" },
    {kNev:"Yasuo" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Yasuo_2.jpg" },
    {kNev:"Zed" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Zed_3.jpg" },
    {kNev:"Lux" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Lux_2.jpg" },
    {kNev:"Akali" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Akali_1.jpg" },
    {kNev:"Lissandra" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Lissandra_1.jpg" },
    {kNev:"Katarina" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Katarina_1.jpg" },
    {kNev:"Diana" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Diana_2.jpg" },
    {kNev:"Annie" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Annie_1.jpg" },
    {kNev:"Talon" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Talon_2.jpg" },
    {kNev:"Syndra" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Syndra_1.jpg" },
    {kNev:"Brand" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Brand_3.jpg" },
    {kNev:"Galio" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Galio_2.jpg" },
    {kNev:"Neeko" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Neeko_0.jpg" },
    {kNev:"Vel'Koz" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Velkoz_1.jpg" },
    {kNev:"Anivia" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Anivia_1.jpg" },
    {kNev:"Orianna" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Orianna_1.jpg" },
    {kNev:"Yone" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Yone_0.jpg" },
    {kNev:"Vex" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Vex_1.jpg" },
    {kNev:"Karma" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Karma_6.jpg" },
    {kNev:"Vladimir" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Vladimir_1.jpg" },
    {kNev:"Le Blanc" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Leblanc_1.jpg" },
    {kNev:"(Hát miért?) Azir" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Azir_1.jpg" },
    {kNev:"Ekko" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Ekko_3.jpg" },
    {kNev:"Irelia" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Irelia_1.jpg" },
    {kNev:"Fizz" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Fizz_1.jpg" },
    {kNev:"Sylas" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Sylas_1.jpg" },
    {kNev:"Ryze" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Ryze_1.jpg" },
    {kNev:"Veigar" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Veigar_1.jpg" },
    {kNev:"Xerath" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Xerath_3.jpg" },
    {kNev:"Kassadin" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Kassadin_1.jpg" },
    {kNev:"Twisted Fate" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/TwistedFate_1.jpg" },
    {kNev:"Qiyana" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Qiyana_1.jpg" },
    {kNev:"Zoe" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Zoe_1.jpg" },
    {kNev:"Malzahar" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Malzahar_1.jpg" },
    {kNev:"Mel" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Mel_0.jpg" },
    {kNev:"Viktor (DIMIZZ!!!)" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Viktor_1.jpg" },
    {kNev:"Akshan" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Akshan_1.jpg" },
    {kNev:"Taliyah" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Taliyah_1.jpg" },
    {kNev:"Aurelion Sol" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/AurelionSol_1.jpg" },
    {kNev:"Cassiopeia" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Cassiopeia_1.jpg" },
    {kNev:"Hwei" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Hwei_1.jpg" },
    {kNev:"Aurora" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Aurora_1.jpg" },
    {kNev:"Fortuna istennő kegyeibe fogadott. Válassz amit szeretnél! " ,kep:"https://nexus.leagueoflegends.com/wp-content/uploads/2018/01/LOL_CMS_174_Article_01_t8x868n8r33v8vdjws23.jpg"}
  ]],

  ['adc',[
    {kNev:"Miss Fortune" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/MissFortune_1.jpg" },
    {kNev:"Ezreal" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Ezreal_1.jpg" },
    {kNev:"Nilah" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Nilah_1.jpg" },
    {kNev:"Twitch" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Twitch_1.jpg" },
    {kNev:"Caitlyn" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Caitlyn_1.jpg" },
    {kNev:"Kai'Sa" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Kaisa_1.jpg" },
    {kNev:"Jinx" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Jinx_1.jpg" },
    {kNev:"Samira" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Samira_1.jpg" },
    {kNev:"Lucian" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Lucian_1.jpg" },
    {kNev:"Senna" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Senna_1.jpg" },
    {kNev:"Vayne" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Vayne_1.jpg" },
    {kNev:"Jhin" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Jhin_1.jpg" },
    {kNev:"Ashe" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Ashe_2.jpg" },
    {kNev:"Tristana" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Tristana_1.jpg" },
    {kNev:"Xayah" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Xayah_4.jpg" },
    {kNev:"Varus" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Varus_3.jpg" },
    {kNev:"Kalista" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Kalista_5.jpg" },
    {kNev:"Kog'Maw" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/KogMaw_3.jpg" },
    {kNev:"Sivir" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Sivir_5.jpg" },
    {kNev:"Smolder" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Smolder_1.jpg" },
    {kNev:"Corki" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Corki_4.jpg" },
    {kNev:"Draven" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Draven_2.jpg" },
    {kNev:"Zeri" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Zeri_1.jpg" },
    {kNev:"Aphelios" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Aphelios_1.jpg" },
    {kNev:"Ziggs" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Ziggs_2.jpg" },
    {kNev:"Yunara" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Yunara_1.jpg" },
    {kNev:"Fortuna istennő kegyeibe fogadott. Válassz amit szeretnél! " ,kep:"https://nexus.leagueoflegends.com/wp-content/uploads/2018/01/LOL_CMS_174_Article_01_t8x868n8r33v8vdjws23.jpg"},
    
    ]],

  ['sup',[
    {kNev:"Lux" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Lux_1.jpg" },
    {kNev:"Karma" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Karma_4.jpg" },
    {kNev:"Morgana" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Morgana_4.jpg" },
    {kNev:"Thresh" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Thresh_5.jpg" },
    {kNev:"Poppy" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Poppy_2.jpg" },
    {kNev:"Blitzcrank" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Blitzcrank_5.jpg" },
    {kNev:"Nami" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Nami_2.jpg" },
    {kNev:"Brand" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Brand_1.jpg" },
    {kNev:"Senna" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Senna_0.jpg" },
    {kNev:"Leona" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Leona_2.jpg" },
    {kNev:"Soraka" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Soraka_4.jpg" },
    {kNev:"Braum" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Braum_1.jpg" },
    {kNev:"Yuumi" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Yuumi_1.jpg" },
    {kNev:"Swain" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Swain_2.jpg" },
    {kNev:"Maokai" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Maokai_1.jpg" },
    {kNev:"Rakan" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Rakan_5.jpg" },
    {kNev:"Milio" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Milio_1.jpg" },
    {kNev:"Pyke" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Pyke_1.jpg" },
    {kNev:"Pantheon" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Pantheon_3.jpg" },
    {kNev:"Janna" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Janna_2.jpg" },
    {kNev:"Nautilus" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Nautilus_4.jpg" },
    {kNev:"Seraphine" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Seraphine_1.jpg" },
    {kNev:"Taric" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Taric_1.jpg" },
    {kNev:"Sona" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Sona_1.jpg" },
    {kNev:"Shaco(A gyász!)" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Shaco_5.jpg" },
    {kNev:"Xerath" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Xerath_1.jpg" },
    {kNev:"Zyra" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Zyra_1.jpg" },
    {kNev:"Tahm Kench" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/TahmKench_1.jpg" },
    {kNev:"Alistar" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Alistar_2.jpg" },
    {kNev:"Lulu" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Lulu_2.jpg" },
    {kNev:"Rell" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Rell_1.jpg" },
    {kNev:"Neeko" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Neeko_1.jpg" },
    {kNev:"Vel'Koz" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Velkoz_2.jpg" },
    {kNev:"Bard" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Bard_1.jpg" },
    {kNev:"Renata Glasc" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Renata_1.jpg" },
    {kNev:"Mel" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Mel_1.jpg" },
    {kNev:"Zilean" , kep:"https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Zilean_1.jpg" },
    {kNev:"Fortuna istennő kegyeibe fogadott. Válassz amit szeretnél! " ,kep:"https://nexus.leagueoflegends.com/wp-content/uploads/2018/01/LOL_CMS_174_Article_01_t8x868n8r33v8vdjws23.jpg"}
  ]]
]); 

get aktualisTomb(): Champion[] {
  return this.championTombok.get(this.valasztottSzerep) || [];
}

randomChampion(): Champion {
  const champions = this.aktualisTomb;
  if (champions.length === 0||this.valasztottSzerep === "valasz") {
    return {kNev: "Válasz előbb szerepet!", kep: "assets/kepek/Down_Pointing_Backhand_Index_Emoji_Icon_ios10_large.webp"};
  }
  const randomIndex = Math.floor(Math.random() * champions.length);
  return champions[randomIndex];
}
randomChampKiir():void {
  this.valasztottChampion = this.randomChampion();
  
}


  szerepKepek: { [kulcs: string]: string } = {
    top: 'assets/kepek/top.png',
    jg: 'assets/kepek/jungle.png',
    mid: 'assets/kepek/mid.webp',
    adc: 'assets/kepek/Bottom.webp',
    sup: 'assets/kepek/supp.png',
    valasz:`assets/kepek/valasz.png`
  };

randomSzerep(): void {
  const szerepek: string[] = ['top', 'jg', 'mid', 'adc', 'sup' ];
  const randomIndex = Math.floor(Math.random() * szerepek.length);
  this.valasztottSzerep = szerepek[randomIndex];
  this.randomChampKiir();
}
}