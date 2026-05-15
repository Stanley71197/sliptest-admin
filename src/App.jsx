import { useState, useEffect } from "react";
import { db } from "./firebase";
import { collection, onSnapshot } from "firebase/firestore";

const SCHOOLS = [
{ id:"SCH001", name:"LAGGHS MACHILIPATNAM", hmName:"HM", hmUser:"hm_lagghs_mtm", hmPass:"hm123" },
  { id:"SCH003", name:"GOVT RAMJEE HIGH SCHOOL MACHILIPATNAM", hmName:"HM", hmUser:"hm_grgh_mtm", hmPass:"hm123" },
  { id:"SCH005", name:"GOVT HIGH SCHOOL DOKIPARRU", hmName:"HM", hmUser:"hm_ghs_dokiparru", hmPass:"hm123" },
  { id:"SCH006", name:"ZPHS CHENNURUI", hmName:"HM", hmUser:"hm_zphs_chennurui", hmPass:"hm123" },
  { id:"SCH007", name:"ZPHS NIDUMOLU", hmName:"HM", hmUser:"hm_zphs_nidumolu", hmPass:"hm123" },
  { id:"SCH008", name:"ZPHS MALLAVOLU", hmName:"HM", hmUser:"hm_zphs_mallavolu", hmPass:"hm123" },
  { id:"SCH009", name:"ZPHS VADLAMANNADU", hmName:"HM", hmUser:"hm_zphs_vadlamannadu", hmPass:"hm123" },
  { id:"SCH010", name:"ZPHS GUDUR", hmName:"HM", hmUser:"hm_zphs_gudur", hmPass:"hm123" },
  { id:"SCH011", name:"ZPHS KANKATAVA", hmName:"HM", hmUser:"hm_zphs_kankatava", hmPass:"hm123" },
  { id:"SCH012", name:"ZPHS TALLAPALEM", hmName:"HM", hmUser:"hm_zphs_tallapalem", hmPass:"hm123" },
  { id:"SCH013", name:"ZPHS CHINNAPURAM", hmName:"HM", hmUser:"hm_zphs_chinnapuram", hmPass:"hm123" },
  { id:"SCH014", name:"ZPHS MAJERU", hmName:"HM", hmUser:"hm_zphs_majeru", hmPass:"hm123" },
  { id:"SCH015", name:"ZPHS GUNDUPALEM", hmName:"HM", hmUser:"hm_zphs_gundupalem", hmPass:"hm123" },
  { id:"SCH016", name:"ZPHS PENUMALLI", hmName:"HM", hmUser:"hm_zphs_penumalli", hmPass:"hm123" },
  { id:"SCH017", name:"ZPHS V KANURU", hmName:"HM", hmUser:"hm_zphs_kanuru", hmPass:"hm123" },
  { id:"SCH018", name:"ZPHS TAPASIPUDI", hmName:"HM", hmUser:"hm_zphs_tapasipudi", hmPass:"hm123" },
  { id:"SCH019", name:"ZPHS MANGALAPURAM", hmName:"HM", hmUser:"hm_zphs_mangalapuram", hmPass:"hm123" },
  { id:"SCH020", name:"ZPHS KAPPALADODDI", hmName:"HM", hmUser:"hm_zphs_kappaladoddi", hmPass:"hm123" },
  { id:"SCH021", name:"ZPHS PEDANA", hmName:"HM", hmUser:"hm_zphs_pedana", hmPass:"hm123" },
  { id:"SCH022", name:"ZPHS TARAKATURU", hmName:"HM", hmUser:"hm_zphs_tarakaturu", hmPass:"hm123" },
  { id:"SCH023", name:"ZPHS NANDIGAMA", hmName:"HM", hmUser:"hm_zphs_nandigama", hmPass:"hm123" },
  { id:"SCH024", name:"ZPHS RAYAVARAM", hmName:"HM", hmUser:"hm_zphs_rayavaram", hmPass:"hm123" },
  { id:"SCH025", name:"ZPHS BUDDALAPALEM", hmName:"HM", hmUser:"hm_zphs_buddalapalem", hmPass:"hm123" },
  { id:"SCH026", name:"ZPHS POLATITHIPPA", hmName:"HM", hmUser:"hm_zphs_polatithippa", hmPass:"hm123" },
  { id:"SCH027", name:"ZPHS CHITTIPALEM", hmName:"HM", hmUser:"hm_zphs_chittipalem", hmPass:"hm123" },
  { id:"SCH031", name:"GOVT HIGH SCHOOL AVANIGADDA", hmName:"HM", hmUser:"hm_ghs_avanigadda", hmPass:"hm123" },
  { id:"SCH032", name:"GOVT ASHRAM HS MOPIDEVI", hmName:"HM", hmUser:"hm_ahs_mopidevi", hmPass:"hm123" },
  { id:"SCH033", name:"ZPHS ETIMOGA", hmName:"HM", hmUser:"hm_zphs_etimoga", hmPass:"hm123" },
  { id:"SCH034", name:"ZPHS SWATANTRAPURAM", hmName:"HM", hmUser:"hm_zphs_swatantrapuram", hmPass:"hm123" },
  { id:"SCH035", name:"ZPHS K KOTHAPALEM", hmName:"HM", hmUser:"hm_zphs_kkothapalem", hmPass:"hm123" },
  { id:"SCH036", name:"ZPHS MOPIDEVI", hmName:"HM", hmUser:"hm_zphs_mopidevi", hmPass:"hm123" },
  { id:"SCH037", name:"ZPHS NAGAYALANKA", hmName:"HM", hmUser:"hm_zphs_nagayalanka", hmPass:"hm123" },
  { id:"SCH038", name:"ZPHS V KOTAPALEM", hmName:"HM", hmUser:"hm_zphs_vkotapalem", hmPass:"hm123" },
  { id:"SCH039", name:"ZPHS TALAGADADEEVI", hmName:"HM", hmUser:"hm_zphs_talagadadeevi", hmPass:"hm123" },
  { id:"SCH040", name:"ZPHS PEDAPROLU", hmName:"HM", hmUser:"hm_zphs_pedaprolu", hmPass:"hm123" },
  { id:"SCH041", name:"ZPHS LINGAREDDYPALEM", hmName:"HM", hmUser:"hm_zphs_lingareddypalem", hmPass:"hm123" },
  { id:"SCH042", name:"ZPHS AVANIGADDA", hmName:"HM", hmUser:"hm_zphs_avanigadda", hmPass:"hm123" },
  { id:"SCH043", name:"ZPHS BHAVADEVARAPALLI", hmName:"HM", hmUser:"hm_zphs_bhavadevarapalli", hmPass:"hm123" },
  { id:"SCH044", name:"ZPHS KALLEPALLE", hmName:"HM", hmUser:"hm_zphs_kallepalle", hmPass:"hm123" },
  { id:"SCH049", name:"ZPHS ARTHAMURU", hmName:"HM", hmUser:"hm_zphs_arthamuru", hmPass:"hm123" },
  { id:"SCH050", name:"ZPHS CHINAGOLLAPALEM", hmName:"HM", hmUser:"hm_zphs_chinagollapalem", hmPass:"hm123" },
  { id:"SCH051", name:"ZPHS CHORAMPUDI", hmName:"HM", hmUser:"hm_zphs_chorampudi", hmPass:"hm123" },
  { id:"SCH052", name:"ZPHS LAKSHMIPURAM", hmName:"HM", hmUser:"hm_zphs_lakshmipuram", hmPass:"hm123" },
  { id:"SCH053", name:"ZPHS MALAPARAJUGUDEM", hmName:"HM", hmUser:"hm_zphs_malaparajugudem", hmPass:"hm123" },
  { id:"SCH054", name:"ZPHS MUNJULURU", hmName:"HM", hmUser:"hm_zphs_munjuluru", hmPass:"hm123" },
  { id:"SCH055", name:"ZPHS SKKM PEDATUMIDI", hmName:"HM", hmUser:"hm_zphs_skkmpedatumidi", hmPass:"hm123" },
  { id:"SCH056", name:"ZPHS SANGAMUDI", hmName:"HM", hmUser:"hm_zphs_sangamudi", hmPass:"hm123" },
  { id:"SCH057", name:"ZPHS PODU", hmName:"HM", hmUser:"hm_zphs_podu", hmPass:"hm123" },
  { id:"SCH058", name:"ZPHS CHINAPANDRAKA", hmName:"HM", hmUser:"hm_zphs_chinapandraka", hmPass:"hm123" },
  { id:"SCH059", name:"ZPHS PALLEPALEM", hmName:"HM", hmUser:"hm_zphs_pallepalem", hmPass:"hm123" },
  { id:"SCH060", name:"ZPHS RALLAREVU", hmName:"HM", hmUser:"hm_zphs_rallarevu", hmPass:"hm123" },
  { id:"SCH061", name:"ZPHS MATLAM", hmName:"HM", hmUser:"hm_zphs_matlam", hmPass:"hm123" },
  { id:"SCH062", name:"ZPHS BANTUMILLI", hmName:"HM", hmUser:"hm_zphs_bantumilli", hmPass:"hm123" },
  { id:"SCH065", name:"ZPHS ATKURU", hmName:"HM", hmUser:"hm_zphs_atkuru", hmPass:"hm123" },
  { id:"SCH066", name:"ZPHS DAVAJIGUDEM", hmName:"HM", hmUser:"hm_zphs_davajigudem", hmPass:"hm123" },
  { id:"SCH067", name:"ZPHS FOR BOYS GANNAVARAM", hmName:"HM", hmUser:"hm_zphs_boysgannavaram", hmPass:"hm123" },
  { id:"SCH068", name:"ZPHS FOR GIRLS GANNAVARAM(VOC)", hmName:"HM", hmUser:"hm_zphs_girlsgannavaram", hmPass:"hm123" },
  { id:"SCH069", name:"ZPHS GOLLANAPALLI", hmName:"HM", hmUser:"hm_zphs_gollanapalli", hmPass:"hm123" },
  { id:"SCH070", name:"ZPHS MANTHENA", hmName:"HM", hmUser:"hm_zphs_manthena", hmPass:"hm123" },
  { id:"SCH071", name:"ZPHS TELAPROLU VOC", hmName:"HM", hmUser:"hm_zphs_telaproluvoc", hmPass:"hm123" },
  { id:"SCH072", name:"ZPHS UNGUTURU", hmName:"HM", hmUser:"hm_zphs_unguturu", hmPass:"hm123" },
  { id:"SCH073", name:"ZPHS VEERAVALLI", hmName:"HM", hmUser:"hm_zphs_veeravalli", hmPass:"hm123" },
  { id:"SCH074", name:"ZPHS VEERAPANENIGUDEM", hmName:"HM", hmUser:"hm_zphs_veerapanenigudem", hmPass:"hm123" },
  { id:"SCH075", name:"ZPHS VELDIPADU", hmName:"HM", hmUser:"hm_zphs_veldipadu", hmPass:"hm123" },
  { id:"SCH076", name:"ZPHS VELERU", hmName:"HM", hmUser:"hm_zphs_veleru", hmPass:"hm123" },
  { id:"SCH077", name:"ZPHS TARIGOPPULA", hmName:"HM", hmUser:"hm_zphs_tarigoppula", hmPass:"hm123" },
  { id:"SCH078", name:"ZPHS PEDA AVUTAPALLI", hmName:"HM", hmUser:"hm_zphs_pedaavutapalli", hmPass:"hm123" },
  { id:"SCH082", name:"GOVT GIRLS HIGH SCHOOL ANGALURU", hmName:"HM", hmUser:"hm_gghs_angaluru", hmPass:"hm123" },
  { id:"SCH084", name:"ZPHS ANGALURU", hmName:"HM", hmUser:"hm_zphs_angaluru", hmPass:"hm123" },
  { id:"SCH085", name:"ZPHS ARUGOLANU", hmName:"HM", hmUser:"hm_zphs_arugolanu", hmPass:"hm123" },
  { id:"SCH086", name:"ZPHS CHOWTAPALLI", hmName:"HM", hmUser:"hm_zphs_chowtapalli", hmPass:"hm123" },
  { id:"SCH087", name:"ZPHS DOSAPADU", hmName:"HM", hmUser:"hm_zphs_dosapadu", hmPass:"hm123" },
  { id:"SCH088", name:"ZPHS ELAMARRU", hmName:"HM", hmUser:"hm_zphs_elamarru", hmPass:"hm123" },
  { id:"SCH089", name:"ZPHS GANGADHARAPURAM", hmName:"HM", hmUser:"hm_zphs_gangadharapuram", hmPass:"hm123" },
  { id:"SCH090", name:"ZPHS KANUMOLU", hmName:"HM", hmUser:"hm_zphs_kanumolu", hmPass:"hm123" },
  { id:"SCH091", name:"ZPHS KOWTHARAM (VOC)", hmName:"HM", hmUser:"hm_zphs_kowtharamvoc", hmPass:"hm123" },
  { id:"SCH092", name:"ZPHS MOTURU", hmName:"HM", hmUser:"hm_zphs_moturu", hmPass:"hm123" },
  { id:"SCH093", name:"ZPHS MANIKONDA", hmName:"HM", hmUser:"hm_zphs_manikonda", hmPass:"hm123" },
  { id:"SCH094", name:"ZPHS NANDIVADA", hmName:"HM", hmUser:"hm_zphs_nandivada", hmPass:"hm123" },
  { id:"SCH095", name:"ZPHS PEDAPARUPUDI", hmName:"HM", hmUser:"hm_zphs_pedaparupudi", hmPass:"hm123" },
  { id:"SCH096", name:"ZPHS RUDRAPAKA", hmName:"HM", hmUser:"hm_zphs_rudrapaka", hmPass:"hm123" },
  { id:"SCH097", name:"ZPHS TAMIRISA", hmName:"HM", hmUser:"hm_zphs_tamirisa", hmPass:"hm123" },
  { id:"SCH098", name:"ZPHS VANAPAMULA", hmName:"HM", hmUser:"hm_zphs_vanapamula", hmPass:"hm123" },
  { id:"SCH099", name:"ZPHS VENNANAPUDI", hmName:"HM", hmUser:"hm_zphs_vennanapudi", hmPass:"hm123" },
  { id:"SCH100", name:"ZPHS VENTRAPRAGADA", hmName:"HM", hmUser:"hm_zphs_ventrapragada", hmPass:"hm123" },
  { id:"SCH101", name:"ZPHS VINNAKOTA", hmName:"HM", hmUser:"hm_zphs_vinnakota", hmPass:"hm123" },
  { id:"SCH102", name:"ZPHS PUTTAGUNTA", hmName:"HM", hmUser:"hm_zphs_puttagunta", hmPass:"hm123" },
  { id:"SCH103", name:"ZPHS LAKSHMI NARASIMHA PURAM", hmName:"HM", hmUser:"hm_zphs_lakshminarasimhapuram", hmPass:"hm123" },
  { id:"SCH108", name:"ZPHS BHATLA PENUMARRU", hmName:"HM", hmUser:"hm_zphs_penumarru", hmPass:"hm123" },
  { id:"SCH109", name:"ZPHS CHALLAPALLI", hmName:"HM", hmUser:"hm_zphs_challapalli", hmPass:"hm123" },
  { id:"SCH110", name:"ZPHS GOGINENIPALEM", hmName:"HM", hmUser:"hm_zphs_goginenupalem", hmPass:"hm123" },
  { id:"SCH111", name:"ZPHS GHANTASALA", hmName:"HM", hmUser:"hm_zphs_ghantasala", hmPass:"hm123" },
  { id:"SCH112", name:"ZPHS KOSURU", hmName:"HM", hmUser:"hm_zphs_kosuru", hmPass:"hm123" },
  { id:"SCH113", name:"ZPHS KAZA", hmName:"HM", hmUser:"hm_zphs_kaza", hmPass:"hm123" },
  { id:"SCH114", name:"SS ZPHS KUCHIPUDI", hmName:"HM", hmUser:"hm_zphs_sskuchipudi", hmPass:"hm123" },
  { id:"SCH115", name:"ZPHS KODALI", hmName:"HM", hmUser:"hm_zphs_kodali", hmPass:"hm123" },
  { id:"SCH116", name:"ZPHS MOVVA", hmName:"HM", hmUser:"hm_zphs_movva", hmPass:"hm123" },
  { id:"SCH117", name:"ZPHS PURITIGADDA", hmName:"HM", hmUser:"hm_zphs_puritigadda", hmPass:"hm123" },
  { id:"SCH118", name:"ZPHS PEDASANAGALLU", hmName:"HM", hmUser:"hm_zphs_pedasanagallu", hmPass:"hm123" },
  { id:"SCH119", name:"ZPHS SRIKAKULAM", hmName:"HM", hmUser:"hm_zphs_srikakulam", hmPass:"hm123" },
  { id:"SCH120", name:"ZPHS VAKKALAGADDA", hmName:"HM", hmUser:"hm_zphs_vakkalagadda", hmPass:"hm123" },
  { id:"SCH121", name:"ZPHS LANKAPALLE", hmName:"HM", hmUser:"hm_zphs_lankapalle", hmPass:"hm123" },
  { id:"SCH125", name:"ZPHS BAPULAPADU", hmName:"HM", hmUser:"hm_zphs_bapulapadu", hmPass:"hm123" },
  { id:"SCH126", name:"ZPHS REMALLE", hmName:"HM", hmUser:"hm_zphs_remalle", hmPass:"hm123" },
  { id:"SCH128", name:"ZPHS ADDADA", hmName:"HM", hmUser:"hm_zphs_addada", hmPass:"hm123" },
  { id:"SCH129", name:"ZPHS ZAMIGOLVEPALLI", hmName:"HM", hmUser:"hm_zphs_zamigolvepalli", hmPass:"hm123" },
  { id:"SCH130", name:"ZPHS ZAMIDAGGUMILLI", hmName:"HM", hmUser:"hm_zphs_zamidaggumilli", hmPass:"hm123" },
  { id:"SCH131", name:"ZPHS KANUMURU", hmName:"HM", hmUser:"hm_zphs_kanumuru", hmPass:"hm123" },
  { id:"SCH132", name:"ZPHS KOTHANIMMAKURU", hmName:"HM", hmUser:"hm_zphs_kothanimmakuru", hmPass:"hm123" },
  { id:"SCH133", name:"ZPHS PAMMARU", hmName:"HM", hmUser:"hm_zphs_pamarru", hmPass:"hm123" },
  { id:"SCH134", name:"ZPHS PASUMARRU", hmName:"HM", hmUser:"hm_zphs_pasumarru", hmPass:"hm123" },
  { id:"SCH136", name:"ZPHS EDUPUGALLU", hmName:"HM", hmUser:"hm_zphs_edupugallu", hmPass:"hm123" },
  { id:"SCH137", name:"ZPHS KANKIPADU", hmName:"HM", hmUser:"hm_zphs_kankipadu", hmPass:"hm123" },
  { id:"SCH138", name:"ZPHS KOLAVENNU", hmName:"HM", hmUser:"hm_zphs_kolavennu", hmPass:"hm123" },
  { id:"SCH139", name:"ZPHS MUSTABADA", hmName:"HM", hmUser:"hm_zphs_mustabada", hmPass:"hm123" },
  { id:"SCH140", name:"ZPHS PENAMALURU", hmName:"HM", hmUser:"hm_zphs_penamaluru", hmPass:"hm123" },
  { id:"SCH141", name:"ZPHS PORANKI", hmName:"HM", hmUser:"hm_zphs_poranki", hmPass:"hm123" },
  { id:"SCH142", name:"ZPHS PUNADIPADU", hmName:"HM", hmUser:"hm_zphs_punadipadu", hmPass:"hm123" },
  { id:"SCH143", name:"ZPHS TENNERU", hmName:"HM", hmUser:"hm_zphs_tenneru", hmPass:"hm123" },
  { id:"SCH144", name:"ZPHS KANURU", hmName:"HM", hmUser:"hm_zphs_kanuru", hmPass:"hm123" },
  { id:"SCH145", name:"ZPHS TADIGADAPA", hmName:"HM", hmUser:"hm_zphs_tadigadapa", hmPass:"hm123" },
  { id:"SCH146", name:"ZPHS VANUKURU", hmName:"HM", hmUser:"hm_zphs_vanukuru", hmPass:"hm123" },
  { id:"SCH147", name:"ZPHS YANAMALAKUDURU", hmName:"HM", hmUser:"hm_zphs_yanamalakuduru", hmPass:"hm123" },
  { id:"SCH149", name:"GOVT HIGH SCHOOL AKUNURU", hmName:"HM", hmUser:"hm_ghs_akunuru", hmPass:"hm123" },
  { id:"SCH150", name:"ZPHS AGINIPARRU", hmName:"HM", hmUser:"hm_zphs_aginiparru", hmPass:"hm123" },
  { id:"SCH151", name:"ZPHS CHORAGUDI", hmName:"HM", hmUser:"hm_zphs_choragudi", hmPass:"hm123" },
  { id:"SCH152", name:"ZPHS GODAVARRU", hmName:"HM", hmUser:"hm_zphs_godavarru", hmPass:"hm123" },
  { id:"SCH153", name:"ZPHS INAPURU", hmName:"HM", hmUser:"hm_zphs_inapuru", hmPass:"hm123" },
  { id:"SCH154", name:"ZPHS INDUPALLI", hmName:"HM", hmUser:"hm_zphs_indupalli", hmPass:"hm123" },
  { id:"SCH155", name:"ZPHS KATURU", hmName:"HM", hmUser:"hm_zphs_katuru", hmPass:"hm123" },
  { id:"SCH156", name:"ZPHS KALAVAPAMULA", hmName:"HM", hmUser:"hm_zphs_kalavapamula", hmPass:"hm123" },
  { id:"SCH157", name:"ZPHS KAPILESWARAPURAM", hmName:"HM", hmUser:"hm_zphs_kapileswarapuram", hmPass:"hm123" },
  { id:"SCH158", name:"ZPHS MEDURU", hmName:"HM", hmUser:"hm_zphs_meduru", hmPass:"hm123" },
  { id:"SCH159", name:"ZPHS MUDUNURU", hmName:"HM", hmUser:"hm_zphs_mudunuru", hmPass:"hm123" },
  { id:"SCH160", name:"ZPHS PENAMAKURU", hmName:"HM", hmUser:"hm_zphs_penamakuru", hmPass:"hm123" },
  { id:"SCH161", name:"ZPHS PAMIDIMUKKALA", hmName:"HM", hmUser:"hm_zphs_pamidimukkala", hmPass:"hm123" },
  { id:"SCH162", name:"ZPHS PRODDUTURU", hmName:"HM", hmUser:"hm_zphs_prodduturu", hmPass:"hm123" },
  { id:"SCH163", name:"ZPHS PEDAOGIRALA", hmName:"HM", hmUser:"hm_zphs_pedaogirala", hmPass:"hm123" },
  { id:"SCH164", name:"ZPHS TADANKI", hmName:"HM", hmUser:"hm_zphs_tadanki", hmPass:"hm123" },
  { id:"SCH165", name:"ZPHS THOTLAVALLURU", hmName:"HM", hmUser:"hm_zphs_thotlavalluru", hmPass:"hm123" },
  { id:"SCH166", name:"ZPHS VUYYURU", hmName:"HM", hmUser:"hm_zphs_vuyyuru", hmPass:"hm123" },
  { id:"SCH167", name:"ZPHS VALLURUPALEM", hmName:"HM", hmUser:"hm_zphs_vallurupalem", hmPass:"hm123" },
  { id:"SCH168", name:"ZPHS NEPPALLI", hmName:"HM", hmUser:"hm_zphs_neppalli", hmPass:"hm123" },
  { id:"SCH173", name:"MHS BANDARKOTA", hmName:"HM", hmUser:"hm_mhs_bandarkota", hmPass:"hm123" },
  { id:"SCH174", name:"MHS DESAIPET", hmName:"HM", hmUser:"hm_mhs_desaipet", hmPass:"hm123" },
  { id:"SCH175", name:"MHS RUSTUMBADA BOYS", hmName:"HM", hmUser:"hm_mhs_boysrustumbada", hmPass:"hm123" },
  { id:"SCH176", name:"MGHS RUSTUMBADAPARK", hmName:"HM", hmUser:"hm_mghs_rustumbadapark", hmPass:"hm123" },
  { id:"SCH177", name:"GVNR MHS KALKHANPET", hmName:"HM", hmUser:"hm_gvnr_mhs_kalkhanpet", hmPass:"hm123" },
  { id:"SCH178", name:"CP MHS CHILAKALPUDI", hmName:"HM", hmUser:"hm_cp_mhs_chilakalpudi", hmPass:"hm123" },
  { id:"SCH179", name:"MHS GILAKALADINDI", hmName:"HM", hmUser:"hm_mhs_gilakaladindi", hmPass:"hm123" },
  { id:"SCH180", name:"ZPHS KONA", hmName:"HM", hmUser:"hm_zphs_kona", hmPass:"hm123" },
  { id:"SCH181", name:"ZPHS PALLETUMMALAPA", hmName:"HM", hmUser:"hm_zphs_palletummalapa", hmPass:"hm123" },
  { id:"SCH182", name:"ZPHS NANDAMURU", hmName:"HM", hmUser:"hm_zphs_nandamuru", hmPass:"hm123" },
  { id:"SCH183", name:"ZPHS THOTAMULA", hmName:"HM", hmUser:"hm_zphs_thotamula", hmPass:"hm123" },
  { id:"SCH184", name:"SPL MPL HS RAILPETA", hmName:"HM", hmUser:"hm_spl_mpl_hs_railpeta", hmPass:"hm123" },
  { id:"SCH185", name:"ZPHS CHEVENDRA", hmName:"HM", hmUser:"hm_zphs_chevendra", hmPass:"hm123" },
  { id:"SCH186", name:"ZPHS POLAVARAM", hmName:"HM", hmUser:"hm_zphs_polavaram", hmPass:"hm123" },
  { id:"SCH187", name:"SPL MPL HS RAJUPETA", hmName:"HM", hmUser:"hm_spl_mpl_hs_rajupeta", hmPass:"hm123" },
  { id:"SCH188", name:"ZPHS KODURU", hmName:"HM", hmUser:"hm_zphs_koduru", hmPass:"hm123" },
  { id:"SCH189", name:"ZPHS EDURUMONDI", hmName:"HM", hmUser:"hm_zphs_edurumondi", hmPass:"hm123" },
  { id:"SCH190", name:"ZPHS URLAGONDITIPPA", hmName:"HM", hmUser:"hm_zphs_urlagonditippa", hmPass:"hm123" },
  { id:"SCH191", name:"ZPHS MALLAVLLI", hmName:"HM", hmUser:"hm_zphs_mallavlli", hmPass:"hm123" },
  { id:"SCH192", name:"ZPHS SUREMPALLI", hmName:"HM", hmUser:"hm_zphs_surempalli", hmPass:"hm123" },
  { id:"SCH193", name:"ZPHS KESARAPALLI", hmName:"HM", hmUser:"hm_zphs_kesarapalli", hmPass:"hm123" },
  { id:"SCH194", name:"ZPHS POTTIPADU", hmName:"HM", hmUser:"hm_zphs_pottipadu", hmPass:"hm123" },
  { id:"SCH195", name:"AN MPL HIGH SCHOOL", hmName:"HM", hmUser:"hm_an_mpl_high_school", hmPass:"hm123" },
  { id:"SCH196", name:"AGK MPL HIGH SCHOOL", hmName:"HM", hmUser:"hm_agk_mpl_high_school", hmPass:"hm123" },
  { id:"SCH197", name:"AKTP MPL HIGHSCHOOL", hmName:"HM", hmUser:"hm_aktp_mpl_highschool", hmPass:"hm123" },
  { id:"SCH198", name:"G MPL HIGH SCHOOL", hmName:"HM", hmUser:"hm_g_mpl_high_school", hmPass:"hm123" },
  { id:"SCH199", name:"SPS MPL HIGH SCHOOL", hmName:"HM", hmUser:"hm_sps_mpl_high_school", hmPass:"hm123" },
  { id:"SCH200", name:"SGVSG MHS", hmName:"HM", hmUser:"hm_sgvsg_mhs", hmPass:"hm123" },
  { id:"SCH201", name:"ZPHS POLUKONDA", hmName:"HM", hmUser:"hm_zphs_polukonda", hmPass:"hm123" },
  { id:"SCH202", name:"SGRK GOVT HS GUDIVA", hmName:"HM", hmUser:"hm_sgrk_govt_hs_gudiva", hmPass:"hm123" },
  { id:"SCH203", name:"ZPHS GUDLAVALLERU-1", hmName:"HM", hmUser:"hm_zphs_gudlavalleru", hmPass:"hm123" },
  { id:"SCH204", name:"ZPHS MADDURU", hmName:"HM", hmUser:"hm_zphs_madduru", hmPass:"hm123" },
  { id:"SCH205", name:"ZPHS GARIKAPARRU", hmName:"HM", hmUser:"hm_zphs_garikaparru", hmPass:"hm123" },
];

function calcPct(o, m) { return m > 0 ? Math.round((o / m) * 100) : 0; }

// Count students scoring below 50% in ANY individual slip test
function countBelow50(students, slipTests, allMarks) {
  const below50Set = new Set();
  students.forEach(s => {
    slipTests.forEach(st => {
      const e = (allMarks[st.id] || {})[s.id];
      if (!e || e.absent) return;
      const stMax = st.subjects.reduce((a, sub) => a + sub.maxMarks, 0);
      if (stMax === 0) return;
      const obtained = st.subjects.reduce((a, sub) => {
        const v = e.scores?.[sub.subj];
        return a + (v !== "" && v !== undefined ? Number(v) : 0);
      }, 0);
      if (calcPct(obtained, stMax) < 50) below50Set.add(s.id);
    });
  });
  return below50Set.size;
}

// Per-test: count students below 50% in that specific test
function countBelow50InTest(students, st, stMarks) {
  let count = 0;
  const stMax = st.subjects.reduce((a, s) => a + s.maxMarks, 0);
  if (stMax === 0) return 0;
  students.forEach(s => {
    const e = stMarks[s.id];
    if (!e || e.absent) return;
    const obtained = st.subjects.reduce((a, sub) => {
      const v = e.scores?.[sub.subj];
      return a + (v !== "" && v !== undefined ? Number(v) : 0);
    }, 0);
    if (calcPct(obtained, stMax) < 50) count++;
  });
  return count;
}

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Sora:wght@400;600;700;800&family=JetBrains+Mono:wght@500;700&display=swap');
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
:root{--bg:#f0f4ff;--card:#fff;--p:#1e40af;--p2:#1d4ed8;--acc:#f59e0b;--red:#ef4444;--green:#16a34a;--orange:#ea580c;--text:#0f172a;--sub:#64748b;--border:#e2e8f0;--sh:0 2px 16px rgba(30,64,175,.09);--r:16px}
body{font-family:'Sora',sans-serif;background:var(--bg);color:var(--text);min-height:100vh;margin:0}
.wrap{max-width:1280px;margin:0 auto;padding:24px}
.hdr{background:linear-gradient(135deg,var(--p),#1e3a8a);padding:18px 28px;display:flex;align-items:center;justify-content:space-between;margin-bottom:28px;border-radius:20px;box-shadow:0 4px 20px rgba(30,64,175,.25)}
.hdr-title{font-size:22px;font-weight:800;color:#fff}
.hdr-sub{font-size:13px;color:rgba(255,255,255,.6);margin-top:2px}
.live-dot{width:8px;height:8px;background:#4ade80;border-radius:50%;display:inline-block;margin-right:6px;animation:pulse 2s infinite}
@keyframes pulse{0%,100%{opacity:1}50%{opacity:.4}}
.stat-grid{display:grid;grid-template-columns:repeat(5,1fr);gap:16px;margin-bottom:24px}
.stat-card{background:var(--card);border-radius:18px;padding:22px 20px;box-shadow:var(--sh)}
.stat-card.warn{border-left:4px solid var(--orange)}
.stat-num{font-family:'JetBrains Mono',monospace;font-size:36px;font-weight:700;color:var(--p);line-height:1}
.stat-num.warn{color:var(--orange)}
.stat-lbl{font-size:13px;font-weight:700;color:var(--sub);margin-top:6px}
.search-wrap{margin-bottom:20px;display:flex;gap:12px;align-items:center;flex-wrap:wrap}
.search-inp{flex:1;min-width:200px;padding:12px 16px;background:var(--card);border:1.5px solid var(--border);border-radius:13px;font-size:15px;outline:none;color:var(--text);font-family:'Sora',sans-serif;box-shadow:var(--sh)}
.search-inp:focus{border-color:var(--p)}
.filter-select{padding:12px 14px;background:var(--card);border:1.5px solid var(--border);border-radius:13px;font-size:14px;outline:none;color:var(--text);font-family:'Sora',sans-serif;box-shadow:var(--sh);cursor:pointer}
.schools-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:16px;margin-bottom:24px}
.sch-card{background:var(--card);border-radius:18px;padding:18px;box-shadow:var(--sh);cursor:pointer;transition:transform .15s,box-shadow .15s;border:2px solid transparent}
.sch-card:hover{transform:translateY(-2px);box-shadow:0 8px 28px rgba(30,64,175,.15);border-color:var(--p)}
.sch-card.selected{border-color:var(--p);background:#f0f6ff}
.sch-sno{font-size:11px;font-weight:800;color:var(--sub);letter-spacing:.5px;margin-bottom:4px}
.sch-name{font-size:14px;font-weight:800;color:var(--text);margin-bottom:10px;line-height:1.3}
.sch-avg{font-family:'JetBrains Mono',monospace;font-size:28px;font-weight:700;color:var(--p);line-height:1;margin-bottom:6px}
.pbar-wrap{height:7px;background:var(--border);border-radius:99px;overflow:hidden;margin-bottom:8px}
.pbar-fill{height:100%;border-radius:99px;background:linear-gradient(90deg,var(--p),var(--p2));transition:width .6s}
.sch-foot{display:flex;gap:8px;font-size:11px;color:var(--sub);flex-wrap:wrap;align-items:center}
.below50-chip{background:#fff7ed;color:var(--orange);font-size:11px;font-weight:800;padding:3px 8px;border-radius:8px;border:1px solid #fed7aa;display:inline-flex;align-items:center;gap:3px}
.detail-panel{background:var(--card);border-radius:18px;padding:24px;box-shadow:var(--sh)}
.panel-title{font-size:20px;font-weight:800;color:var(--text);margin-bottom:4px}
.panel-sub{font-size:13px;color:var(--sub);margin-bottom:10px}
.panel-alert{background:#fff7ed;border:1px solid #fed7aa;border-radius:12px;padding:12px 16px;font-size:13px;font-weight:700;color:var(--orange);margin-bottom:18px;display:flex;align-items:center;gap:8px}
.tabs{display:flex;gap:8px;margin-bottom:18px;flex-wrap:wrap}
.tab-btn{padding:9px 18px;border-radius:12px;border:2px solid var(--border);background:var(--bg);font-size:13px;font-weight:700;cursor:pointer;font-family:'Sora',sans-serif;color:var(--sub)}
.tab-btn.on{background:var(--p);border-color:var(--p);color:#fff}
table{width:100%;border-collapse:collapse}
th{font-size:11px;font-weight:800;color:var(--sub);text-transform:uppercase;letter-spacing:.6px;padding:10px 12px;text-align:left;border-bottom:2px solid var(--border);background:#fafbff;white-space:nowrap}
td{padding:10px 12px;font-size:13px;border-bottom:1px solid var(--border)}
tr:last-child td{border-bottom:none}
tr:hover td{background:#f8faff}
tr.below50-row td{background:#fff7ed}
tr.below50-row:hover td{background:#ffedd5}
.badge{display:inline-block;padding:3px 9px;border-radius:20px;font-size:11px;font-weight:800;color:#fff}
.pass-b{background:var(--green)}
.fail-b{background:var(--red)}
.abs-b{background:#94a3b8}
.warn-b{background:var(--orange)}
.mono{font-family:'JetBrains Mono',monospace;font-weight:700}
.subj-chip{display:inline-block;background:#eff6ff;color:var(--p);font-size:11px;font-weight:700;padding:2px 7px;border-radius:6px;margin:2px}
.loading{display:flex;flex-direction:column;align-items:center;justify-content:center;min-height:100vh;gap:12px;color:var(--sub)}
.spinner{width:44px;height:44px;border:4px solid var(--border);border-top-color:var(--p);border-radius:50%;animation:spin .8s linear infinite}
@keyframes spin{to{transform:rotate(360deg)}}
.login-wrap{min-height:100vh;display:flex;align-items:center;justify-content:center;background:linear-gradient(150deg,#1e3a8a,#1d4ed8)}
.login-card{background:#fff;border-radius:24px;padding:40px 36px;width:380px;box-shadow:0 20px 60px rgba(0,0,0,.2)}
.login-title{font-size:22px;font-weight:800;color:var(--text);margin-bottom:6px}
.login-sub{font-size:13px;color:var(--sub);margin-bottom:24px}
.lf{margin-bottom:14px}
.lf label{display:block;font-size:11px;font-weight:700;color:var(--sub);margin-bottom:5px;letter-spacing:.5px;text-transform:uppercase}
.lf input{width:100%;padding:12px 14px;background:var(--bg);border:1.5px solid var(--border);border-radius:12px;font-size:15px;outline:none;color:var(--text);font-family:'Sora',sans-serif;box-sizing:border-box}
.lf input:focus{border-color:var(--p);background:#fff}
.lbtn{width:100%;padding:14px;background:linear-gradient(135deg,var(--p),var(--p2));border:none;border-radius:13px;color:#fff;font-size:15px;font-weight:800;cursor:pointer;font-family:'Sora',sans-serif;margin-top:4px}
.lerr{color:var(--red);font-size:13px;margin-top:10px;font-weight:600}
.no-data{text-align:center;padding:40px;color:var(--sub);font-size:14px}
.legend{display:flex;gap:14px;align-items:center;font-size:12px;color:var(--sub);margin-bottom:12px;flex-wrap:wrap}
.legend-dot{width:10px;height:10px;border-radius:3px;display:inline-block;margin-right:4px}
@media(max-width:900px){.stat-grid{grid-template-columns:1fr 1fr}.schools-grid{grid-template-columns:1fr}}
`;

function AdminLogin({ onLogin }) {
  const [user, setUser] = useState("");
  const [pass, setPass] = useState("");
  const [err, setErr] = useState("");
  function go() {
    if (user === "admin" && pass === "admin123") onLogin();
    else setErr("Invalid credentials. Use admin / admin123");
  }
  return (
    <div className="login-wrap">
      <div className="login-card">
        <div style={{ fontSize: 40, marginBottom: 14 }}>🛡</div>
        <div className="login-title">Admin Dashboard</div>
        <div className="login-sub">Slip Test Management · Krishna District</div>
        <div className="lf"><label>Username</label><input placeholder="admin" value={user} onChange={e => setUser(e.target.value)} /></div>
        <div className="lf"><label>Password</label><input type="password" placeholder="••••••••" value={pass} onChange={e => setPass(e.target.value)} onKeyDown={e => e.key === "Enter" && go()} /></div>
        <button className="lbtn" onClick={go}>Login →</button>
        {err && <div className="lerr">⚠ {err}</div>}
      </div>
    </div>
  );
}

function SchoolDetail({ school, students, slipTests, allMarks }) {
  const [tab, setTab] = useState("tests");

  const below50Total = countBelow50(students, slipTests, allMarks);

  function testSummary(st) {
    const stMarks = allMarks[st.id] || {};
    const stMax = st.subjects.reduce((a, s) => a + s.maxMarks, 0);
    let tot = 0, mx = 0, pass = 0, fail = 0, absent = 0;
    students.forEach(s => {
      const e = stMarks[s.id]; if (!e) return;
      if (e.absent) { absent++; return; }
      if (e.pass === true) pass++;
      if (e.pass === false) fail++;
      mx += stMax;
      st.subjects.forEach(sub => { const v = e.scores?.[sub.subj]; if (v !== "" && v !== undefined) tot += Number(v); });
    });
    const avg = mx > 0 ? calcPct(tot, mx) : null;
    const below50 = countBelow50InTest(students, st, stMarks);
    return { avg, pass, fail, absent, stMax, below50 };
  }

  function studentSummary(s) {
    let tot = 0, mx = 0, pass = 0, fail = 0, absent = 0;
    slipTests.forEach(st => {
      const e = (allMarks[st.id] || {})[s.id]; if (!e) return;
      if (e.absent) { absent++; return; }
      if (e.pass === true) pass++;
      if (e.pass === false) fail++;
      const stMax = st.subjects.reduce((a, sub) => a + sub.maxMarks, 0);
      mx += stMax;
      st.subjects.forEach(sub => { const v = e.scores?.[sub.subj]; if (v !== "" && v !== undefined) tot += Number(v); });
    });
    return { avg: mx > 0 ? calcPct(tot, mx) : null, pass, fail, absent };
  }

  // Per student: list which tests they scored below 50%
  function getStudentBelow50Tests(s) {
    const bad = [];
    slipTests.forEach(st => {
      const e = (allMarks[st.id] || {})[s.id];
      if (!e || e.absent) return;
      const stMax = st.subjects.reduce((a, sub) => a + sub.maxMarks, 0);
      if (stMax === 0) return;
      const obtained = st.subjects.reduce((a, sub) => {
        const v = e.scores?.[sub.subj];
        return a + (v !== "" && v !== undefined ? Number(v) : 0);
      }, 0);
      if (calcPct(obtained, stMax) < 50) bad.push({ stName: st.name, obtained, stMax, pct: calcPct(obtained, stMax) });
    });
    return bad;
  }

  return (
    <div className="detail-panel">
      <div className="panel-title">{school.name}</div>
      <div className="panel-sub">{students.length} students &nbsp;·&nbsp; {slipTests.length} slip tests</div>

      {below50Total > 0 && (
        <div className="panel-alert">
          ⚠ <span>{below50Total} student{below50Total > 1 ? "s" : ""} scored below 50% in at least one slip test</span>
        </div>
      )}

      <div className="tabs">
        <button className={"tab-btn" + (tab === "tests" ? " on" : "")} onClick={() => setTab("tests")}>📋 Slip Tests</button>
        <button className={"tab-btn" + (tab === "students" ? " on" : "")} onClick={() => setTab("students")}>👥 Students</button>
        {below50Total > 0 && (
          <button className={"tab-btn" + (tab === "below50" ? " on" : "")}
            style={tab !== "below50" ? { borderColor: "#fed7aa", color: "var(--orange)", background: "#fff7ed" } : { background: "var(--orange)", borderColor: "var(--orange)" }}
            onClick={() => setTab("below50")}>
            ⚠ Below 50% ({below50Total})
          </button>
        )}
      </div>

      {tab === "tests" && (
        slipTests.length === 0
          ? <div className="no-data">No slip tests created yet</div>
          : <div style={{ overflowX: "auto" }}>
            <div className="legend">
              <span><span className="legend-dot" style={{ background: "#fed7aa" }}></span>Below 50% count highlighted in orange</span>
            </div>
            <table>
              <thead><tr>
                <th>Test Name</th><th>Date</th><th>Subjects</th><th>Pass</th><th>Fail</th><th>Absent</th>
                <th style={{ color: "var(--orange)" }}>⚠ Below 50%</th><th>Avg %</th>
              </tr></thead>
              <tbody>
                {slipTests.map(st => {
                  const s = testSummary(st);
                  return (
                    <tr key={st.id}>
                      <td style={{ fontWeight: 700 }}>{st.name}</td>
                      <td style={{ color: "var(--sub)" }}>{st.date}</td>
                      <td>{st.subjects.map(s => <span key={s.subj} className="subj-chip">{s.subj}({s.maxMarks})</span>)}</td>
                      <td><span className="mono" style={{ color: "var(--green)" }}>{s.pass}</span></td>
                      <td><span className="mono" style={{ color: "var(--red)" }}>{s.fail}</span></td>
                      <td><span className="mono" style={{ color: "#94a3b8" }}>{s.absent}</span></td>
                      <td>
                        {s.below50 > 0
                          ? <span className="badge warn-b">{s.below50} students</span>
                          : <span style={{ color: "var(--green)", fontWeight: 700 }}>✓ None</span>}
                      </td>
                      <td><span className="mono" style={{ color: "var(--p)", fontSize: 15 }}>{s.avg !== null ? s.avg + "%" : "—"}</span></td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
      )}

      {tab === "students" && (
        students.length === 0
          ? <div className="no-data">No students added yet</div>
          : <div style={{ overflowX: "auto" }}>
            <div className="legend">
              <span><span className="legend-dot" style={{ background: "#fed7aa" }}></span>Orange rows = scored below 50% in at least one test</span>
            </div>
            <table>
              <thead><tr>
                <th>Roll</th><th>Name</th><th>Gender</th>
                {slipTests.map(st => <th key={st.id}>{st.name}</th>)}
                <th>Overall</th><th style={{ color: "var(--orange)" }}>⚠ Below 50%</th><th>Status</th>
              </tr></thead>
              <tbody>
                {[...students].sort((a, b) => a.rollNo.localeCompare(b.rollNo, undefined, { numeric: true })).map(s => {
                  const ss = studentSummary(s);
                  const badTests = getStudentBelow50Tests(s);
                  const isBelow = badTests.length > 0;
                  return (
                    <tr key={s.id} className={isBelow ? "below50-row" : ""}>
                      <td className="mono">{s.rollNo}</td>
                      <td style={{ fontWeight: 700 }}>{s.name}</td>
                      <td style={{ color: "var(--sub)" }}>{s.gender}</td>
                      {slipTests.map(st => {
                        const e = (allMarks[st.id] || {})[s.id];
                        const stMax = st.subjects.reduce((a, sub) => a + sub.maxMarks, 0);
                        const obtained = e && !e.absent ? st.subjects.reduce((a, sub) => {
                          const v = e.scores?.[sub.subj]; return a + (v !== "" && v !== undefined ? Number(v) : 0);
                        }, 0) : null;
                        const pctVal = obtained !== null ? calcPct(obtained, stMax) : null;
                        const isTestBelow = pctVal !== null && pctVal < 50;
                        return (
                          <td key={st.id}>
                            {!e ? <span style={{ color: "#94a3b8" }}>—</span>
                              : e.absent ? <span className="badge abs-b">Ab</span>
                                : <span className="mono" style={{ color: isTestBelow ? "var(--orange)" : "var(--p)", fontWeight: isTestBelow ? 800 : 700 }}>
                                  {obtained}/{stMax}
                                  {isTestBelow && <span style={{ fontSize: 10, marginLeft: 3 }}>({pctVal}%)</span>}
                                </span>}
                          </td>
                        );
                      })}
                      <td><span className="mono" style={{ color: "var(--p)", fontSize: 14 }}>{ss.avg !== null ? ss.avg + "%" : "—"}</span></td>
                      <td>
                        {isBelow
                          ? <span className="badge warn-b">{badTests.length} test{badTests.length > 1 ? "s" : ""}</span>
                          : slipTests.length > 0 ? <span style={{ color: "var(--green)", fontWeight: 700, fontSize: 12 }}>✓ None</span>
                            : <span style={{ color: "#94a3b8" }}>—</span>}
                      </td>
                      <td>
                        {ss.pass > 0 && ss.fail === 0 ? <span className="badge pass-b">Pass</span>
                          : ss.fail > 0 ? <span className="badge fail-b">Fail</span>
                            : <span style={{ color: "#94a3b8" }}>—</span>}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
      )}

      {tab === "below50" && (
        <div style={{ overflowX: "auto" }}>
          {(() => {
            const flagged = students.filter(s => getStudentBelow50Tests(s).length > 0)
              .sort((a, b) => a.rollNo.localeCompare(b.rollNo, undefined, { numeric: true }));

            return (
              <>
                {/* School + count summary banner */}
                <div style={{
                  background: flagged.length > 0 ? "#fff7ed" : "#f0fdf4",
                  border: "1px solid " + (flagged.length > 0 ? "#fed7aa" : "#86efac"),
                  borderRadius: 14, padding: "16px 20px", marginBottom: 16,
                  display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 12
                }}>
                  <div>
                    <div style={{ fontSize: 15, fontWeight: 800, color: "var(--text)", marginBottom: 3 }}>
                      {school.name}
                    </div>
                    <div style={{ fontSize: 13, color: "var(--sub)" }}>
                      Students scored below 50% in at least one slip test
                    </div>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <div style={{
                      fontFamily: "'JetBrains Mono',monospace", fontSize: 36, fontWeight: 800, lineHeight: 1,
                      color: flagged.length > 0 ? "var(--orange)" : "var(--green)"
                    }}>
                      {flagged.length}
                    </div>
                    <div style={{ fontSize: 12, fontWeight: 700, color: "var(--sub)", marginTop: 3 }}>
                      {flagged.length === 0 ? "✓ All students above 50%" : `student${flagged.length > 1 ? "s" : ""} below 50%`}
                    </div>
                  </div>
                </div>
              </>
            );
          })()}
          {(() => {
            const flagged = students.filter(s => getStudentBelow50Tests(s).length > 0)
              .sort((a, b) => a.rollNo.localeCompare(b.rollNo, undefined, { numeric: true }));
            if (flagged.length === 0) return <div className="no-data" style={{ color: "var(--green)" }}>✓ No students below 50% in any test</div>;
            return (
              <table>
                <thead><tr>
                  <th>Roll</th><th>Name</th><th>Gender</th><th>Tests Below 50%</th><th>Details</th>
                </tr></thead>
                <tbody>
                  {flagged.map(s => {
                    const badTests = getStudentBelow50Tests(s);
                    return (
                      <tr key={s.id}>
                        <td className="mono">{s.rollNo}</td>
                        <td style={{ fontWeight: 800 }}>{s.name}</td>
                        <td style={{ color: "var(--sub)" }}>{s.gender}</td>
                        <td><span className="badge warn-b">{badTests.length} test{badTests.length > 1 ? "s" : ""}</span></td>
                        <td>
                          {badTests.map((bt, i) => (
                            <span key={i} style={{ display: "inline-block", background: "#fff7ed", border: "1px solid #fed7aa", borderRadius: 8, padding: "3px 9px", fontSize: 12, fontWeight: 700, color: "var(--orange)", marginRight: 6, marginBottom: 4 }}>
                              {bt.stName}: {bt.obtained}/{bt.stMax} ({bt.pct}%)
                            </span>
                          ))}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            );
          })()}
        </div>
      )}
    </div>
  );
}

function Dashboard({ onLogout }) {
  const [allData, setAllData] = useState({});
  const [loading, setLoading] = useState(true);
  const [selSchool, setSelSchool] = useState(SCHOOLS[0].id);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    const unsubs = [];
    const tmp = {};
    let loadedCount = 0;
    SCHOOLS.forEach(sch => {
      tmp[sch.id] = { students: [], slipTests: [], marks: {} };
      unsubs.push(onSnapshot(collection(db, "schools", sch.id, "students"), snap => {
        tmp[sch.id] = { ...tmp[sch.id], students: snap.docs.map(d => ({ id: d.id, ...d.data() })) };
        setAllData(p => ({ ...p, [sch.id]: { ...tmp[sch.id] } }));
      }));
      unsubs.push(onSnapshot(collection(db, "schools", sch.id, "slipTests"), snap => {
        tmp[sch.id] = { ...tmp[sch.id], slipTests: snap.docs.map(d => ({ id: d.id, ...d.data() })) };
        setAllData(p => ({ ...p, [sch.id]: { ...tmp[sch.id] } }));
      }));
      unsubs.push(onSnapshot(collection(db, "schools", sch.id, "marks"), snap => {
        const m = {};
        snap.docs.forEach(d => { const [stId, stuId] = d.id.split("__"); if (!m[stId]) m[stId] = {}; m[stId][stuId] = d.data(); });
        tmp[sch.id] = { ...tmp[sch.id], marks: m };
        setAllData(p => ({ ...p, [sch.id]: { ...tmp[sch.id] } }));
        loadedCount++;
        if (loadedCount >= SCHOOLS.length) setLoading(false);
      }));
    });
    return () => unsubs.forEach(u => u());
  }, []);

  function schSummary(schId) {
    const d = allData[schId];
    if (!d) return { avg: null, students: 0, slipTests: 0, pass: 0, fail: 0, absent: 0, below50: 0 };
    let tot = 0, mx = 0, pass = 0, fail = 0, absent = 0;
    d.students.forEach(s => {
      d.slipTests.forEach(st => {
        const e = (d.marks[st.id] || {})[s.id]; if (!e) return;
        if (e.absent) { absent++; return; }
        if (e.pass === true) pass++;
        if (e.pass === false) fail++;
        const stMax = st.subjects.reduce((a, sub) => a + sub.maxMarks, 0);
        mx += stMax;
        st.subjects.forEach(sub => { const v = e.scores?.[sub.subj]; if (v !== "" && v !== undefined) tot += Number(v); });
      });
    });
    const below50 = countBelow50(d.students, d.slipTests, d.marks);
    return { avg: mx > 0 ? calcPct(tot, mx) : null, students: d.students.length, slipTests: d.slipTests.length, pass, fail, absent, below50 };
  }

  const globalStats = SCHOOLS.reduce((acc, sch) => {
    const s = schSummary(sch.id);
    acc.students += s.students; acc.tests += s.slipTests;
    acc.pass += s.pass; acc.fail += s.fail; acc.below50 += s.below50;
    if (s.avg !== null) { acc.avgSum += s.avg; acc.avgCount++; }
    return acc;
  }, { students: 0, tests: 0, pass: 0, fail: 0, below50: 0, avgSum: 0, avgCount: 0 });
  const globalAvg = globalStats.avgCount > 0 ? Math.round(globalStats.avgSum / globalStats.avgCount) : null;

  const filteredSchools = SCHOOLS.filter(sch => {
    const matchSearch = sch.name.toLowerCase().includes(search.toLowerCase());
    const ss = schSummary(sch.id);
    const matchFilter =
      filter === "all" ? true :
      filter === "active" ? ss.slipTests > 0 :
      filter === "no-tests" ? ss.slipTests === 0 :
      filter === "no-data" ? ss.students === 0 :
      filter === "below50" ? ss.below50 > 0 : true;
    return matchSearch && matchFilter;
  });

  if (loading) return <div className="loading"><div className="spinner" /><div>Loading all school data from Firebase…</div></div>;

  const selData = allData[selSchool] || { students: [], slipTests: [], marks: {} };
  const selSch = SCHOOLS.find(s => s.id === selSchool);

  return (
    <div style={{ background: "var(--bg)", minHeight: "100vh" }}>
      <div className="wrap">
        <div className="hdr">
          <div>
            <div className="hdr-title">🛡 Slip Test Admin Dashboard</div>
            <div className="hdr-sub"><span className="live-dot" />Live · Krishna District · {SCHOOLS.length} Schools</div>
          </div>
          <button onClick={onLogout} style={{ background: "rgba(255,255,255,.15)", border: "none", borderRadius: 10, color: "#fff", padding: "9px 16px", fontSize: 13, fontWeight: 700, cursor: "pointer", fontFamily: "'Sora',sans-serif" }}>Logout</button>
        </div>

        <div className="stat-grid">
          <div className="stat-card"><div className="stat-num">{SCHOOLS.length}</div><div className="stat-lbl">🏫 Schools</div></div>
          <div className="stat-card"><div className="stat-num">{globalStats.students}</div><div className="stat-lbl">👥 Total Students</div></div>
          <div className="stat-card"><div className="stat-num">{globalStats.tests}</div><div className="stat-lbl">📋 Total Tests</div></div>
          <div className="stat-card"><div className="stat-num" style={{ color: globalAvg !== null ? "var(--p)" : "var(--sub)" }}>{globalAvg !== null ? globalAvg + "%" : "—"}</div><div className="stat-lbl">📊 Overall Avg</div></div>
          <div className="stat-card warn">
            <div className="stat-num warn">{globalStats.below50}</div>
            <div className="stat-lbl">⚠ Below 50% (any test)</div>
          </div>
        </div>

        <div className="search-wrap">
          <input className="search-inp" placeholder="🔍 Search schools…" value={search} onChange={e => setSearch(e.target.value)} />
          <select className="filter-select" value={filter} onChange={e => setFilter(e.target.value)}>
            <option value="all">All Schools</option>
            <option value="active">Has Tests</option>
            <option value="no-tests">No Tests Yet</option>
            <option value="no-data">No Students</option>
            <option value="below50">Has Below 50% Students</option>
          </select>
          <span style={{ fontSize: 13, color: "var(--sub)", fontWeight: 600 }}>{filteredSchools.length} shown</span>
        </div>

        <div className="schools-grid">
          {filteredSchools.map(sch => {
            const s = schSummary(sch.id);
            return (
              <div key={sch.id} className={"sch-card" + (selSchool === sch.id ? " selected" : "")} onClick={() => setSelSchool(sch.id)}>
                <div className="sch-sno">{sch.id.replace("SCH", "#")}</div>
                <div className="sch-name">{sch.name}</div>
                <div className="sch-avg">{s.avg !== null ? s.avg + "%" : "—"}</div>
                <div className="pbar-wrap"><div className="pbar-fill" style={{ width: (s.avg ?? 0) + "%" }} /></div>
                <div className="sch-foot">
                  <span>{s.students} students</span>
                  <span>{s.slipTests} tests</span>
                  <span style={{ color: "var(--green)" }}>✓{s.pass}</span>
                  <span style={{ color: "var(--red)" }}>✗{s.fail}</span>
                  {s.below50 > 0 && (
                    <span className="below50-chip">⚠ {s.below50} below 50%</span>
                  )}
                </div>
              </div>
            );
          })}
          {filteredSchools.length === 0 && <div style={{ gridColumn: "1/-1", textAlign: "center", padding: 40, color: "var(--sub)", fontSize: 14 }}>No schools match your search</div>}
        </div>

        {selSch && (
          <SchoolDetail
            school={selSch}
            students={selData.students}
            slipTests={selData.slipTests}
            allMarks={selData.marks}
          />
        )}
      </div>
    </div>
  );
}

export default function AdminApp() {
  const [loggedIn, setLoggedIn] = useState(false);
  return (
    <>
      <style>{CSS}</style>
      {!loggedIn ? <AdminLogin onLogin={() => setLoggedIn(true)} /> : <Dashboard onLogout={() => setLoggedIn(false)} />}
    </>
  );
}