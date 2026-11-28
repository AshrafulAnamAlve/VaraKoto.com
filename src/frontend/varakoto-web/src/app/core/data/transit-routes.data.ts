import { MetroStation, BusRouteInfo, StopCoordinate } from '../models/transit-guide.model';

export const METRO_LINE_6_STATIONS: MetroStation[] = [
  {
    id: 'uttara-north',
    nameBn: 'উত্তরা উত্তর (দিয়াবাড়ী)',
    nameEn: 'Uttara North',
    order: 1,
    latitude: 23.8691,
    longitude: 90.3674,
    aliases: ['uttara north', 'diabari', 'দিয়াবাড়ী', 'উত্তরা উত্তর', 'sector 15', 'সেক্টর ১৫', 'uttara sector 15']
  },
  {
    id: 'uttara-center',
    nameBn: 'উত্তরা সেন্টার',
    nameEn: 'Uttara Center',
    order: 2,
    latitude: 23.8598,
    longitude: 90.3652,
    aliases: ['uttara center', 'উত্তরা সেন্টার', 'sector 17', 'sector 18', 'uttara sector 18', 'সেক্টর ১৭', 'সেক্টর ১৮']
  },
  {
    id: 'uttara-south',
    nameBn: 'উত্তরা দক্ষিণ',
    nameEn: 'Uttara South',
    order: 3,
    latitude: 23.8458,
    longitude: 90.3635,
    aliases: ['uttara south', 'উত্তরা দক্ষিণ', 'sector 16', 'সেক্টর ১৬']
  },
  {
    id: 'pallabi',
    nameBn: 'পল্লবী',
    nameEn: 'Pallabi',
    order: 4,
    latitude: 23.8260,
    longitude: 90.3642,
    aliases: ['pallabi', 'পল্লবী', 'mirpur 12', 'মিরপুর ১২', 'mirpur 11.5', 'মিরপুর ১১.৫', 'purobi', 'পুরবী']
  },
  {
    id: 'mirpur-11',
    nameBn: 'মিরপুর ১১',
    nameEn: 'Mirpur 11',
    order: 5,
    latitude: 23.8190,
    longitude: 90.3653,
    aliases: ['mirpur 11', 'মিরপুর ১১', 'benarasi polli', 'বেনারসী পল্লী']
  },
  {
    id: 'mirpur-10',
    nameBn: 'মিরপুর ১০',
    nameEn: 'Mirpur 10',
    order: 6,
    latitude: 23.8070,
    longitude: 90.3685,
    aliases: ['mirpur 10', 'মিরপুর ১০', 'mirpur golchottor', 'মিরপুর গোলচত্বর', 'mirpur stadium', 'মিরপুর স্টেডিয়াম']
  },
  {
    id: 'kazipara',
    nameBn: 'কাজীপাড়া',
    nameEn: 'Kazipara',
    order: 7,
    latitude: 23.7995,
    longitude: 90.3718,
    aliases: ['kazipara', 'কাজীপাড়া', 'kazi para', 'পশ্চিম কাজীপাড়া']
  },
  {
    id: 'shewrapara',
    nameBn: 'শেওড়াপাড়া',
    nameEn: 'Shewrapara',
    order: 8,
    latitude: 23.7912,
    longitude: 90.3749,
    aliases: ['shewrapara', 'শেওড়াপাড়া', 'shewra para', 'পশ্চিম শেওড়াপাড়া']
  },
  {
    id: 'agargaon',
    nameBn: 'আগারগাঁও',
    nameEn: 'Agargaon',
    order: 9,
    latitude: 23.7785,
    longitude: 90.3802,
    aliases: ['agargaon', 'আগারগাঁও', 'passport office', 'পাসপোর্ট অফিস', 'pangu hospital', 'পঙ্গু হাসপাতাল', 'shishu hospital', 'শিশু হাসপাতাল']
  },
  {
    id: 'bijoy-sarani',
    nameBn: 'বিজয় সরণি',
    nameEn: 'Bijoy Sarani',
    order: 10,
    latitude: 23.7654,
    longitude: 90.3847,
    aliases: ['bijoy sarani', 'বিজয় সরণি', 'বিজয় সরণী', 'bijoy shoroni', 'military museum', 'সামরিক জাদুঘর', 'মিলিটারি মিউজিয়াম']
  },
  {
    id: 'farmgate',
    nameBn: 'ফার্মগেট',
    nameEn: 'Farmgate',
    order: 11,
    latitude: 23.7573,
    longitude: 90.3895,
    aliases: ['farmgate', 'ফার্মগেট', 'ananda cinema', 'আনন্দ সিনেমা', 'khamarbari', 'খামারবাড়ি', 'tejturi bazar', 'তেজতুরী বাজার']
  },
  {
    id: 'karwan-bazar',
    nameBn: 'কারওয়ান বাজার',
    nameEn: 'Karwan Bazar',
    order: 12,
    latitude: 23.7508,
    longitude: 90.3932,
    aliases: ['karwan bazar', 'কারওয়ান বাজার', 'kawran bazar', 'petrobangla', 'বাংলামোটর', 'বাংলামটর', 'banglamotor', 'panthapath', 'পান্থপথ', 'sonargaon']
  },
  {
    id: 'shahbagh',
    nameBn: 'শাহবাগ',
    nameEn: 'Shahbagh',
    order: 13,
    latitude: 23.7393,
    longitude: 90.3960,
    aliases: ['shahbagh', 'shahbag', 'শাহবাগ', 'bsmmu', 'পিজি হাসপাতাল', 'dhaka club', 'ঢাকা ক্লাব', 'national museum', 'জাতীয় জাদুঘর', 'ramna park', 'রমনা পার্ক']
  },
  {
    id: 'dhaka-university',
    nameBn: 'ঢাকা বিশ্ববিদ্যালয়',
    nameEn: 'Dhaka University',
    order: 14,
    latitude: 23.7320,
    longitude: 90.3958,
    aliases: ['dhaka university', 'ঢাকা বিশ্ববিদ্যালয়', 'du campus', 'টিএসসি', 'tsc', 'curzon hall', 'কার্জন হল', 'doyel chottor', 'দোয়েল চত্বর', 'central shaheed minar', 'কেন্দ্রীয় শহীদ মিনার']
  },
  {
    id: 'secretariat',
    nameBn: 'বাংলাদেশ সচিবালয় (প্রেস ক্লাব)',
    nameEn: 'Bangladesh Secretariat',
    order: 15,
    latitude: 23.7297,
    longitude: 90.4080,
    aliases: ['secretariat', 'বাংলাদেশ সচিবালয়', 'সচিবালয়', 'national press club', 'জাতীয় প্রেস ক্লাব', 'press club', 'প্রেস ক্লাব', 'paltan', 'পল্টন', 'bijoynagar', 'বিজয়নগর', 'topkhana', 'তোপখানা', 'segunbagicha', 'সেগুনবাগিচা']
  },
  {
    id: 'motijheel',
    nameBn: 'মতিঝিল',
    nameEn: 'Motijheel',
    order: 16,
    latitude: 23.7280,
    longitude: 90.4190,
    aliases: ['motijheel', 'মতিঝিল', 'shapla chottor', 'শাপলা চত্বর', 'dilkusha', 'দিলকুশা', 'dainik bangla', 'দৈনিক বাংলা', 'bangladesh bank', 'বাংলাদেশ ব্যাংক', 'fakirapool', 'ফকিরাপুল']
  }
];

export const DHAKA_STOP_COORDINATES: Record<string, StopCoordinate> = {
  'mirpur 1': { lat: 23.7956, lng: 90.3537, labelBn: 'মিরপুর ১' },
  'mirpur 2': { lat: 23.8052, lng: 90.3601, labelBn: 'মিরপুর ২' },
  'mirpur 10': { lat: 23.8069, lng: 90.3687, labelBn: 'মিরপুর ১০' },
  'mirpur 11': { lat: 23.8185, lng: 90.3664, labelBn: 'মিরপুর ১১' },
  'mirpur 12': { lat: 23.8272, lng: 90.3653, labelBn: 'মিরপুর ১২' },
  'mirpur 14': { lat: 23.7997, lng: 90.3872, labelBn: 'মিরপুর ১৪' },
  'kazipara': { lat: 23.7978, lng: 90.3712, labelBn: 'কাজীপাড়া' },
  'shewrapara': { lat: 23.7905, lng: 90.3734, labelBn: 'শেওড়াপাড়া' },
  'agargaon': { lat: 23.7781, lng: 90.3798, labelBn: 'আগারগাঁও' },
  'bijoy sarani': { lat: 23.7625, lng: 90.3865, labelBn: 'বিজয় সরণি' },
  'farmgate': { lat: 23.7561, lng: 90.3872, labelBn: 'ফার্মগেট' },
  'karwan bazar': { lat: 23.7505, lng: 90.3934, labelBn: 'কারওয়ান বাজার' },
  'banglamotor': { lat: 23.7461, lng: 90.3954, labelBn: 'বাংলামোটর' },
  'shahbagh': { lat: 23.7383, lng: 90.3957, labelBn: 'শাহবাগ' },
  'press club': { lat: 23.7298, lng: 90.4075, labelBn: 'প্রেস ক্লাব' },
  'paltan': { lat: 23.7312, lng: 90.4121, labelBn: 'পল্টন' },
  'motijheel': { lat: 23.7289, lng: 90.4182, labelBn: 'মতিঝিল' },
  'gulistan': { lat: 23.7258, lng: 90.4115, labelBn: 'গুলিস্তান' },
  'sadarghat': { lat: 23.7058, lng: 90.4112, labelBn: 'সদরঘাট' },
  'azimpur': { lat: 23.7275, lng: 90.3871, labelBn: 'আজিমপুর' },
  'nilkhet': { lat: 23.7328, lng: 90.3882, labelBn: 'নীলক্ষেত' },
  'new market': { lat: 23.7335, lng: 90.3845, labelBn: 'নিউ মার্কেট' },
  'science lab': { lat: 23.7397, lng: 90.3831, labelBn: 'সায়েন্স ল্যাব' },
  'kalabagan': { lat: 23.7492, lng: 90.3812, labelBn: 'কলাবাগান' },
  'dhanmondi': { lat: 23.7465, lng: 90.3765, labelBn: 'ধানমন্ডি' },
  'dhanmondi 27': { lat: 23.7534, lng: 90.3768, labelBn: 'ধানমন্ডি ২৭' },
  'shankar': { lat: 23.7512, lng: 90.3645, labelBn: 'শংকর' },
  'sukrabad': { lat: 23.7538, lng: 90.3805, labelBn: 'শুক্রাবাদ' },
  'panthapath': { lat: 23.7512, lng: 90.3895, labelBn: 'পান্থপথ' },
  'asad gate': { lat: 23.7592, lng: 90.3725, labelBn: 'আসাদ গেট' },
  'mohammadpur': { lat: 23.7578, lng: 90.3603, labelBn: 'মোহাম্মদপুর' },
  'bosila': { lat: 23.7521, lng: 90.3421, labelBn: 'বসিলা' },
  'ghatarchar': { lat: 23.7475, lng: 90.3250, labelBn: 'ঘাটারচর' },
  'shyamoli': { lat: 23.7712, lng: 90.3644, labelBn: 'শ্যামলী' },
  'kallyanpur': { lat: 23.7801, lng: 90.3605, labelBn: 'কল্যাণপুর' },
  'technical': { lat: 23.7845, lng: 90.3547, labelBn: 'টেকনিক্যাল' },
  'gabtoli': { lat: 23.7828, lng: 90.3458, labelBn: 'গাবতলী' },
  'aminbazar': { lat: 23.7842, lng: 90.3345, labelBn: 'আমিনবাজার' },
  'hemayetpur': { lat: 23.7965, lng: 90.2685, labelBn: 'হেমায়েতপুর' },
  'savar': { lat: 23.8445, lng: 90.2582, labelBn: 'সাভার' },
  'kochukhet': { lat: 23.7915, lng: 90.3912, labelBn: 'কচুক্ষেত' },
  'jahangir gate': { lat: 23.7735, lng: 90.3895, labelBn: 'জাহাঙ্গীর গেট' },
  'kalshi': { lat: 23.8248, lng: 90.3752, labelBn: 'কালশী' },
  'ecb': { lat: 23.8236, lng: 90.3912, labelBn: 'ইসিবি চত্বর' },
  'mohakhali': { lat: 23.7778, lng: 90.4005, labelBn: 'মহাখালী' },
  'satrasta': { lat: 23.7612, lng: 90.3985, labelBn: 'তেজগাঁও সাতরাস্তা' },
  'nabisco': { lat: 23.7685, lng: 90.4012, labelBn: 'নাবিস্কো' },
  'banani': { lat: 23.7937, lng: 90.4043, labelBn: 'বনানী' },
  'kakoli': { lat: 23.7918, lng: 90.4005, labelBn: 'বনানী কাকলী' },
  'gulshan 1': { lat: 23.7785, lng: 90.4178, labelBn: 'গুলশান ১' },
  'gulshan 2': { lat: 23.7949, lng: 90.4143, labelBn: 'গুলশান ২' },
  'police plaza': { lat: 23.7732, lng: 90.4158, labelBn: 'পুলিশ প্লাজা' },
  'natun bazar': { lat: 23.7978, lng: 90.4242, labelBn: 'নতুন বাজার' },
  'badda': { lat: 23.7844, lng: 90.4267, labelBn: 'বাড্ডা' },
  'rampura': { lat: 23.7634, lng: 90.4258, labelBn: 'রামপুরা' },
  'malibagh': { lat: 23.7468, lng: 90.4158, labelBn: 'মালিবাগ' },
  'mouchak': { lat: 23.7462, lng: 90.4138, labelBn: 'মৌচাক' },
  'mogbazar': { lat: 23.7485, lng: 90.4072, labelBn: 'মগবাজার' },
  'shantinagar': { lat: 23.7412, lng: 90.4152, labelBn: 'শান্তিনগর' },
  'kakrail': { lat: 23.7389, lng: 90.4105, labelBn: 'কাকরাইল' },
  'kamalapur': { lat: 23.7314, lng: 90.4255, labelBn: 'কমলাপুর' },
  'khilgaon': { lat: 23.7538, lng: 90.4228, labelBn: 'খিলগাঁও' },
  'basabo': { lat: 23.7421, lng: 90.4305, labelBn: 'বাসাবো' },
  'mugda': { lat: 23.7312, lng: 90.4325, labelBn: 'মুগদা' },
  'sayedabad': { lat: 23.7153, lng: 90.4286, labelBn: 'সায়েদাবাদ' },
  'jatrabari': { lat: 23.7118, lng: 90.4344, labelBn: 'যাত্রাবাড়ী' },
  'shonir akhra': { lat: 23.7042, lng: 90.4498, labelBn: 'শনির আখড়া' },
  'postogola': { lat: 23.6912, lng: 90.4318, labelBn: 'পোস্তগোলা' },
  'demra': { lat: 23.7245, lng: 90.4895, labelBn: 'ডেমরা' },
  'signboard': { lat: 23.6845, lng: 90.4782, labelBn: 'সাইনবোর্ড' },
  'chittagong road': { lat: 23.6985, lng: 90.5125, labelBn: 'চিটাগাং রোড' },
  'chashara': { lat: 23.6238, lng: 90.4998, labelBn: 'চাষাড়া' },
  'kuril': { lat: 23.8164, lng: 90.4208, labelBn: 'কুড়িল বিশ্বরোড' },
  'khilkhet': { lat: 23.8305, lng: 90.4182, labelBn: 'খিলক্ষেত' },
  'airport': { lat: 23.8512, lng: 90.4074, labelBn: 'বিমানবন্দর' },
  'uttara': { lat: 23.8681, lng: 90.3995, labelBn: 'উত্তরা' },
  'diabari': { lat: 23.8887, lng: 90.3789, labelBn: 'দিয়াবাড়ী' },
  'abdullahpur': { lat: 23.8835, lng: 90.3978, labelBn: 'আবদুল্লাহপুর' },
  'tongi': { lat: 23.8967, lng: 90.4042, labelBn: 'টঙ্গী' },
  'gazipur chowrasta': { lat: 23.9989, lng: 90.3842, labelBn: 'গাজীপুর চৌরাস্তা' }
};

export const CHATTOGRAM_STOP_COORDINATES: Record<string, StopCoordinate> = {
  'kalurghat': { lat: 22.3945, lng: 91.8845, labelBn: 'কালুরঘাট' },
  'bahaddarhat': { lat: 22.3683, lng: 91.8443, labelBn: 'বহদ্দারহাট' },
  'muradpur': { lat: 22.3645, lng: 91.8389, labelBn: 'মুরাদপুর' },
  '2 no gate': { lat: 22.3652, lng: 91.8265, labelBn: '২ নং গেট' },
  'gec': { lat: 22.3585, lng: 91.8222, labelBn: 'জিইসি মোড়' },
  'lalkhan bazar': { lat: 22.3512, lng: 91.8175, labelBn: 'লালখান বাজার' },
  'tigerpass': { lat: 22.3445, lng: 91.8152, labelBn: 'টাইগারপাস' },
  'dewanhat': { lat: 22.3412, lng: 91.8085, labelBn: 'দেওয়ানহাট' },
  'agrabad': { lat: 22.3276, lng: 91.8123, labelBn: 'আগ্রাবাদ' },
  'barik building': { lat: 22.3210, lng: 91.8090, labelBn: 'বারিক বিল্ডিং' },
  'patenga': { lat: 22.2385, lng: 91.7912, labelBn: 'পতেঙ্গা' },
  'sea beach': { lat: 22.2385, lng: 91.7912, labelBn: 'সী বিচ' },
  'cepz': { lat: 22.2895, lng: 91.7812, labelBn: 'চট্টগ্রাম ইপিজেড' },
  'new market': { lat: 22.3353, lng: 91.8329, labelBn: 'নিউ মার্কেট' },
  'kotwali': { lat: 22.3335, lng: 91.8365, labelBn: 'কোতোয়ালী' },
  'anderkilla': { lat: 22.3395, lng: 91.8385, labelBn: 'আন্দরকিল্লা' },
  'chawkbazar': { lat: 22.3589, lng: 91.8398, labelBn: 'চকবাজার' },
  'ak khan': { lat: 22.3789, lng: 91.7778, labelBn: 'এ কে খান গেট' },
  'alankar': { lat: 22.3705, lng: 91.7828, labelBn: 'অলংকার মোড়' },
  'halishahar': { lat: 22.3412, lng: 91.7825, labelBn: 'হালিশহর' },
  'oxygen': { lat: 22.3912, lng: 91.8285, labelBn: 'অক্সিজেন মোড়' }
};

export const DHAKA_BUS_ROUTES: BusRouteInfo[] = [
  {
    nameBn: 'বিহঙ্গ পরিবহন',
    nameEn: 'Bihanga Paribahan',
    stops: ['mirpur 12', 'mirpur 11', 'mirpur 10', 'kazipara', 'shewrapara', 'agargaon', 'bijoy sarani', 'farmgate', 'karwan bazar', 'banglamotor', 'shahbagh', 'paltan', 'motijheel', 'azimpur'],
    stopsBn: ['মিরপুর ১২', 'মিরপুর ১১', 'মিরপুর ১০', 'কাজীপাড়া', 'শেওড়াপাড়া', 'আগারগাঁও', 'বিজয় সরণি', 'ফার্মগেট', 'কারওয়ান বাজার', 'বাংলামোটর', 'শাহবাগ', 'পল্টন', 'মতিঝিল', 'আজিমপুর']
  },
  {
    nameBn: 'শিখর পরিবহন',
    nameEn: 'Shikor Paribahan',
    stops: ['mirpur 12', 'mirpur 11', 'mirpur 10', 'kazipara', 'shewrapara', 'agargaon', 'farmgate', 'karwan bazar', 'banglamotor', 'shahbagh', 'press club', 'paltan', 'motijheel', 'sayedabad', 'jatrabari'],
    stopsBn: ['মিরপুর ১২', 'মিরপুর ১১', 'মিরপুর ১০', 'কাজীপাড়া', 'শেওড়াপাড়া', 'আগারগাঁও', 'ফার্মগেট', 'কারওয়ান বাজার', 'বাংলামোটর', 'শাহবাগ', 'প্রেস ক্লাব', 'পল্টন', 'মতিঝিল', 'সায়েদাবাদ', 'যাত্রাবাড়ী']
  },
  {
    nameBn: 'বিকল্প অটো সার্ভিস',
    nameEn: 'Bikolpo Auto Service',
    stops: ['mirpur 14', 'mirpur 10', 'kazipara', 'shewrapara', 'agargaon', 'farmgate', 'karwan bazar', 'banglamotor', 'shahbagh', 'paltan', 'motijheel', 'sayedabad'],
    stopsBn: ['মিরপুর ১৪', 'মিরপুর ১০', 'কাজীপাড়া', 'শেওড়াপাড়া', 'আগারগাঁও', 'ফার্মগেট', 'কারওয়ান বাজার', 'বাংলামোটর', 'শাহবাগ', 'পল্টন', 'মতিঝিল', 'সায়েদাবাদ']
  },
  {
    nameBn: 'মিরপুর মেট্রো সার্ভিস',
    nameEn: 'Mirpur Metro Service',
    stops: ['mirpur 1', 'mirpur 2', 'mirpur 10', 'kazipara', 'shewrapara', 'agargaon', 'farmgate', 'karwan bazar', 'shahbagh', 'press club', 'motijheel'],
    stopsBn: ['মিরপুর ১', 'মিরপুর ২', 'মিরপুর ১০', 'কাজীপাড়া', 'শেওড়াপাড়া', 'আগারগাঁও', 'ফার্মগেট', 'কারওয়ান বাজার', 'শাহবাগ', 'প্রেস ক্লাব', 'মতিঝিল']
  },
  {
    nameBn: 'প্রজাপতি পরিবহন',
    nameEn: 'Projapoti Paribahan',
    stops: ['mohammadpur', 'asad gate', 'shyamoli', 'kallyanpur', 'technical', 'mirpur 1', 'mirpur 2', 'mirpur 10', 'mirpur 14', 'ecb', 'kalshi', 'airport', 'uttara', 'abdullahpur'],
    stopsBn: ['মোহাম্মদপুর', 'আসাদ গেট', 'শ্যামলী', 'কল্যাণপুর', 'টেকনিক্যাল', 'মিরপুর ১', 'মিরপুর ২', 'মিরপুর ১০', 'মিরপুর ১৪', 'ইসিবি', 'কালশী', 'এয়ারপোর্ট', 'উত্তরা', 'আবদুল্লাহপুর']
  },
  {
    nameBn: 'পরিস্থান পরিবহন',
    nameEn: 'Paristhan Paribahan',
    stops: ['ghatarchar', 'bosila', 'mohammadpur', 'asad gate', 'shyamoli', 'kallyanpur', 'technical', 'mirpur 1', 'mirpur 10', 'kalshi', 'ecb', 'airport', 'uttara', 'abdullahpur'],
    stopsBn: ['ঘাটারচর', 'বসিলা', 'মোহাম্মদপুর', 'আসাদ গেট', 'শ্যামলী', 'কল্যাণপুর', 'টেকনিক্যাল', 'মিরপুর ১', 'মিরপুর ১০', 'কালশী', 'ইসিবি', 'এয়ারপোর্ট', 'উত্তরা', 'আবদুল্লাহপুর']
  },
  {
    nameBn: 'তুরাগ পরিবহন',
    nameEn: 'Turag Paribahan',
    stops: ['jatrabari', 'sayedabad', 'malibagh', 'mouchak', 'rampura', 'badda', 'natun bazar', 'kuril', 'khilkhet', 'airport', 'uttara', 'abdullahpur', 'tongi'],
    stopsBn: ['যাত্রাবাড়ী', 'সায়েদাবাদ', 'মালিবাগ', 'মৌচাক', 'রামপুরা', 'বাড্ডা', 'নতুন বাজার', 'কুড়িল', 'খিলক্ষেত', 'এয়ারপোর্ট', 'উত্তরা', 'আবদুল্লাহপুর', 'টঙ্গী']
  },
  {
    nameBn: 'রাইদা পরিবহন',
    nameEn: 'Raida Paribahan',
    stops: ['postogola', 'jatrabari', 'sayedabad', 'mugda', 'khilgaon', 'malibagh', 'rampura', 'badda', 'natun bazar', 'kuril', 'khilkhet', 'airport', 'uttara', 'diabari'],
    stopsBn: ['পোস্তগোলা', 'যাত্রাবাড়ী', 'সায়েদাবাদ', 'মুগদা', 'খিলগাঁও', 'মালিবাগ', 'রামপুরা', 'বাড্ডা', 'নতুন বাজার', 'কুড়িল', 'খিলক্ষেত', 'এয়ারপোর্ট', 'উত্তরা', 'দিয়াবাড়ী']
  },
  {
    nameBn: 'অনাবিল পরিবহন',
    nameEn: 'Anabil Paribahan',
    stops: ['signboard', 'shonir akhra', 'jatrabari', 'sayedabad', 'malibagh', 'rampura', 'badda', 'natun bazar', 'kuril', 'khilkhet', 'airport', 'uttara', 'abdullahpur', 'tongi', 'gazipur chowrasta'],
    stopsBn: ['সাইনবোর্ড', 'শনির আখড়া', 'যাত্রাবাড়ী', 'সায়েদাবাদ', 'মালিবাগ', 'রামপুরা', 'বাড্ডা', 'নতুন বাজার', 'কুড়িল', 'খিলক্ষেত', 'এয়ারপোর্ট', 'উত্তরা', 'আবদুল্লাহপুর', 'টঙ্গী', 'গাজীপুর চৌরাস্তা']
  },
  {
    nameBn: 'ভিক্টর ক্লাসিক',
    nameEn: 'Victor Classic',
    stops: ['sadarghat', 'gulistan', 'paltan', 'kakrail', 'shantinagar', 'malibagh', 'mouchak', 'rampura', 'badda', 'natun bazar', 'kuril', 'khilkhet', 'airport', 'uttara', 'abdullahpur'],
    stopsBn: ['সদরঘাট', 'গুলিস্তান', 'পল্টন', 'কাকরাইল', 'শান্তিনগর', 'মালিবাগ', 'মৌচাক', 'রামপুরা', 'বাড্ডা', 'নতুন বাজার', 'কুড়িল', 'খিলক্ষেত', 'এয়ারপোর্ট', 'উত্তরা', 'আবদুল্লাহপুর']
  },
  {
    nameBn: 'সুপ্রভাত পরিবহন',
    nameEn: 'Suprobhat Paribahan',
    stops: ['sadarghat', 'gulistan', 'paltan', 'kakrail', 'shantinagar', 'malibagh', 'mouchak', 'rampura', 'badda', 'natun bazar', 'kuril', 'khilkhet', 'airport', 'uttara', 'abdullahpur', 'tongi', 'gazipur chowrasta'],
    stopsBn: ['সদরঘাট', 'গুলিস্তান', 'পল্টন', 'কাকরাইল', 'শান্তিনগর', 'মালিবাগ', 'মৌচাক', 'রামপুরা', 'বাড্ডা', 'নতুন বাজার', 'কুড়িল', 'খিলক্ষেত', 'এয়ারপোর্ট', 'উত্তরা', 'আবদুল্লাহপুর', 'টঙ্গী', 'গাজীপুর চৌরাস্তা']
  },
  {
    nameBn: 'বলাকা পরিবহন',
    nameEn: 'Balaka Paribahan',
    stops: ['sayedabad', 'motijheel', 'kakrail', 'shantinagar', 'malibagh', 'mouchak', 'mogbazar', 'satrasta', 'nabisco', 'mohakhali', 'banani', 'kakoli', 'kuril', 'khilkhet', 'airport', 'uttara', 'abdullahpur', 'tongi', 'gazipur chowrasta'],
    stopsBn: ['সায়েদাবাদ', 'মতিঝিল', 'কাকরাইল', 'শান্তিনগর', 'মালিবাগ', 'মৌচাক', 'মগবাজার', 'সাতরাস্তা', 'নাবিস্কো', 'মহাখালী', 'বনানী', 'কাকলী', 'কুড়িল', 'খিলক্ষেত', 'এয়ারপোর্ট', 'উত্তরা', 'আবদুল্লাহপুর', 'টঙ্গী', 'গাজীপুর চৌরাস্তা']
  },
  {
    nameBn: '৬ নম্বর মতিঝিল-গুলশান',
    nameEn: '6 Number Motijheel-Gulshan',
    stops: ['motijheel', 'paltan', 'kakrail', 'shantinagar', 'malibagh', 'mouchak', 'mogbazar', 'satrasta', 'nabisco', 'mohakhali', 'gulshan 1', 'gulshan 2', 'natun bazar'],
    stopsBn: ['মতিঝিল', 'পল্টন', 'কাকরাইল', 'শান্তিনগর', 'মালিবাগ', 'মৌচাক', 'মগবাজার', 'সাতরাস্তা', 'নাবিস্কো', 'মহাখালী', 'গুলশান ১', 'গুলশান ২', 'নতুন বাজার']
  },
  {
    nameBn: 'বিকাশ পরিবহন',
    nameEn: 'Bikash Paribahan',
    stops: ['azimpur', 'nilkhet', 'new market', 'science lab', 'kalabagan', 'dhanmondi', 'dhanmondi 27', 'asad gate', 'shyamoli', 'kallyanpur', 'technical', 'gabtoli'],
    stopsBn: ['আজিমপুর', 'নীলক্ষেত', 'নিউ মার্কেট', 'সায়েন্স ল্যাব', 'কলাবাগান', 'ধানমন্ডি', 'ধানমন্ডি ২৭', 'আসাদ গেট', 'শ্যামলী', 'কল্যাণপুর', 'টেকনিক্যাল', 'গাবতলী']
  },
  {
    nameBn: 'মিডলাইন পরিবহন',
    nameEn: 'Midline Paribahan',
    stops: ['mohammadpur', 'shankar', 'dhanmondi 27', 'kalabagan', 'science lab', 'shahbagh', 'press club', 'paltan', 'motijheel'],
    stopsBn: ['মোহাম্মদপুর', 'শংকর', 'ধানমন্ডি ২৭', 'কলাবাগান', 'সায়েন্স ল্যাব', 'শাহবাগ', 'প্রেস ক্লাব', 'পল্টন', 'মতিঝিল']
  },
  {
    nameBn: 'তরঙ্গ প্লাস',
    nameEn: 'Taranga Plus',
    stops: ['mohammadpur', 'asad gate', 'dhanmondi 27', 'sukrabad', 'panthapath', 'farmgate', 'mogbazar', 'mouchak', 'malibagh', 'khilgaon', 'sayedabad'],
    stopsBn: ['মোহাম্মদপুর', 'আসাদ গেট', 'ধানমন্ডি ২৭', 'শুক্রাবাদ', 'পান্থপথ', 'ফার্মগেট', 'মগবাজার', 'মৌচাক', 'মালিবাগ', 'খিলগাঁও', 'সায়েদাবাদ']
  },
  {
    nameBn: 'রমজান পরিবহন',
    nameEn: 'Ramjan Paribahan',
    stops: ['gabtoli', 'technical', 'kallyanpur', 'shyamoli', 'asad gate', 'mohammadpur', 'farmgate', 'mogbazar', 'mouchak', 'malibagh', 'khilgaon', 'basabo', 'mugda', 'demra'],
    stopsBn: ['গাবতলী', 'টেকনিক্যাল', 'কল্যাণপুর', 'শ্যামলী', 'আসাদ গেট', 'মোহাম্মদপুর', 'ফার্মগেট', 'মগবাজার', 'মৌচাক', 'মালিবাগ', 'খিলগাঁও', 'বাসাবো', 'মুগদা', 'ডেমরা']
  },
  {
    nameBn: 'বোরাক পরিবহন',
    nameEn: 'Borak Paribahan',
    stops: ['dhanmondi', 'kalabagan', 'science lab', 'shahbagh', 'press club', 'paltan', 'motijheel', 'kamalapur'],
    stopsBn: ['ধানমন্ডি', 'কলাবাগান', 'সায়েন্স ল্যাব', 'শাহবাগ', 'প্রেস ক্লাব', 'পল্টন', 'মতিঝিল', 'কমলাপুর']
  },
  {
    nameBn: 'আজমিরী গ্লোরি',
    nameEn: 'Azmiri Glory',
    stops: ['sadarghat', 'gulistan', 'shahbagh', 'banglamotor', 'karwan bazar', 'farmgate', 'jahangir gate', 'mohakhali', 'banani', 'kakoli', 'kuril', 'khilkhet', 'airport', 'uttara', 'abdullahpur', 'tongi', 'gazipur chowrasta'],
    stopsBn: ['সদরঘাট', 'গুলিস্তান', 'শাহবাগ', 'বাংলামোটর', 'কারওয়ান বাজার', 'ফার্মগেট', 'জাহাঙ্গীর গেট', 'মহাখালী', 'বনানী', 'কাকলী', 'কুড়িল', 'খিলক্ষেত', 'এয়ারপোর্ট', 'উত্তরা', 'আবদুল্লাহপুর', 'টঙ্গী', 'গাজীপুর চৌরাস্তা']
  },
  {
    nameBn: 'লাব্বাইক পরিবহন',
    nameEn: 'Labbaik Paribahan',
    stops: ['savar', 'hemayetpur', 'aminbazar', 'gabtoli', 'technical', 'kallyanpur', 'shyamoli', 'asad gate', 'farmgate', 'karwan bazar', 'mogbazar', 'mouchak', 'malibagh', 'mugda', 'sayedabad', 'jatrabari', 'shonir akhra', 'signboard'],
    stopsBn: ['সাভার', 'হেমায়েতপুর', 'আমিনবাজার', 'গাবতলী', 'টেকনিক্যাল', 'কল্যাণপুর', 'শ্যামলী', 'আসাদ গেট', 'ফার্মগেট', 'কারওয়ান বাজার', 'মগবাজার', 'মৌচাক', 'মালিবাগ', 'মুগদা', 'সায়েদাবাদ', 'যাত্রাবাড়ী', 'শনির আখড়া', 'সাইনবোর্ড']
  },
  {
    nameBn: 'আলিফ পরিবহন',
    nameEn: 'Alif Paribahan',
    stops: ['mirpur 1', 'mirpur 2', 'mirpur 10', 'mirpur 14', 'kochukhet', 'banani', 'kakoli', 'gulshan 2', 'natun bazar', 'badda', 'rampura', 'banasree'],
    stopsBn: ['মিরপুর ১', 'মিরপুর ২', 'মিরপুর ১০', 'মিরপুর ১৪', 'কচুক্ষেত', 'বনানী', 'কাকলী', 'গুলশান ২', 'নতুন বাজার', 'বাড্ডা', 'রামপুরা', 'বনশ্রী']
  },
  {
    nameBn: 'বৈশাখী পরিবহন',
    nameEn: 'Baishakhi Paribahan',
    stops: ['savar', 'gabtoli', 'mirpur 1', 'mirpur 10', 'kochukhet', 'banani', 'gulshan 1', 'badda', 'natun bazar'],
    stopsBn: ['সাভার', 'গাবতলী', 'মিরপুর ১', 'মিরপুর ১০', 'কচুক্ষেত', 'বনানী', 'গুলশান ১', 'বাড্ডা', 'নতুন বাজার']
  },
  {
    nameBn: 'রবরব পরিবহন',
    nameEn: 'Robrob Paribahan',
    stops: ['mirpur 12', 'mirpur 11', 'mirpur 10', 'mirpur 14', 'kochukhet', 'banani', 'gulshan 2', 'natun bazar', 'badda', 'rampura'],
    stopsBn: ['মিরপুর ১২', 'মিরপুর ১১', 'মিরপুর ১০', 'মিরপুর ১৪', 'কচুক্ষেত', 'বনানী', 'গুলশান ২', 'নতুন বাজার', 'বাড্ডা', 'রামপুরা']
  },
  {
    nameBn: 'দিশারী পরিবহন',
    nameEn: 'Dishari Paribahan',
    stops: ['mirpur 1', 'mirpur 2', 'mirpur 10', 'kazipara', 'shewrapara', 'agargaon', 'farmgate', 'karwan bazar', 'banglamotor', 'shahbagh', 'gulistan', 'sadarghat'],
    stopsBn: ['মিরপুর ১', 'মিরপুর ২', 'মিরপুর ১০', 'কাজীপাড়া', 'শেওড়াপাড়া', 'আগারগাঁও', 'ফার্মগেট', 'কারওয়ান বাজার', 'বাংলামোটর', 'শাহবাগ', 'গুলিস্তান', 'সদরঘাট']
  },
  {
    nameBn: 'ট্রান্সসিলভা পরিবহন',
    nameEn: 'Transilva Paribahan',
    stops: ['mirpur 1', 'technical', 'kallyanpur', 'shyamoli', 'asad gate', 'science lab', 'shahbagh', 'press club', 'paltan', 'motijheel', 'sayedabad', 'jatrabari'],
    stopsBn: ['মিরপুর ১', 'টেকনিক্যাল', 'কল্যাণপুর', 'শ্যামলী', 'আসাদ গেট', 'সায়েন্স ল্যাব', 'শাহবাগ', 'প্রেস ক্লাব', 'পল্টন', 'মতিঝিল', 'সায়েদাবাদ', 'যাত্রাবাড়ী']
  },
  {
    nameBn: 'বসুমতী পরিবহন',
    nameEn: 'Basumati Paribahan',
    stops: ['gabtoli', 'technical', 'mirpur 1', 'mirpur 2', 'mirpur 10', 'mirpur 11', 'kalshi', 'ecb', 'airport', 'uttara', 'abdullahpur', 'tongi', 'gazipur chowrasta'],
    stopsBn: ['গাবতলী', 'টেকনিক্যাল', 'মিরপুর ১', 'মিরপুর ২', 'মিরপুর ১০', 'মিরপুর ১১', 'কালশী', 'ইসিবি', 'এয়ারপোর্ট', 'উত্তরা', 'আবদুল্লাহপুর', 'টঙ্গী', 'গাজীপুর']
  },
  {
    nameBn: 'স্বাধীন এক্সপ্রেস',
    nameEn: 'Swadhin Express',
    stops: ['gabtoli', 'technical', 'kallyanpur', 'shyamoli', 'asad gate', 'kalabagan', 'science lab', 'shahbagh', 'press club', 'gulistan', 'motijheel'],
    stopsBn: ['গাবতলী', 'টেকনিক্যাল', 'কল্যাণপুর', 'শ্যামলী', 'আসাদ গেট', 'কলাবাগান', 'সায়েন্স ল্যাব', 'শাহবাগ', 'প্রেস ক্লাব', 'গুলিস্তান', 'মতিঝিল']
  },
  {
    nameBn: '৮ নম্বর বাস',
    nameEn: '8 Number Bus',
    stops: ['gabtoli', 'technical', 'kallyanpur', 'shyamoli', 'asad gate', 'kalabagan', 'science lab', 'new market', 'azimpur', 'gulistan', 'sadarghat', 'jatrabari'],
    stopsBn: ['গাবতলী', 'টেকনিক্যাল', 'কল্যাণপুর', 'শ্যামলী', 'আসাদ গেট', 'কলাবাগান', 'সায়েন্স ল্যাব', 'নিউ মার্কেট', 'আজিমপুর', 'গুলিস্তান', 'সদরঘাট', 'যাত্রাবাড়ী']
  },
  {
    nameBn: 'আকাশ পরিবহন',
    nameEn: 'Akash Paribahan',
    stops: ['kadamtali', 'jatrabari', 'sayedabad', 'malibagh', 'mouchak', 'rampura', 'badda', 'natun bazar', 'kuril', 'khilkhet', 'airport', 'uttara', 'abdullahpur', 'tongi'],
    stopsBn: ['কদমতলী', 'যাত্রাবাড়ী', 'সায়েদাবাদ', 'মালিবাগ', 'মৌচাক', 'রামপুরা', 'বাড্ডা', 'নতুন বাজার', 'কুড়িল', 'খিলক্ষেত', 'এয়ারপোর্ট', 'উত্তরা', 'আবদুল্লাহপুর', 'টঙ্গী']
  },
  {
    nameBn: 'উইনার পরিবহন',
    nameEn: 'Winner Paribahan',
    stops: ['azimpur', 'nilkhet', 'science lab', 'kalabagan', 'dhanmondi', 'dhanmondi 27', 'asad gate', 'farmgate', 'jahangir gate', 'mohakhali', 'banani', 'kakoli', 'kuril', 'khilkhet', 'airport', 'uttara', 'abdullahpur'],
    stopsBn: ['আজিমপুর', 'নীলক্ষেত', 'সায়েন্স ল্যাব', 'কলাবাগান', 'ধানমন্ডি', 'ধানমন্ডি ২৭', 'আসাদ গেট', 'ফার্মগেট', 'জাহাঙ্গীর গেট', 'মহাখালী', 'বনানী', 'কাকলী', 'কুড়িল', 'খিলক্ষেত', 'এয়ারপোর্ট', 'উত্তরা', 'আবদুল্লাহপুর']
  },
  {
    nameBn: 'ঢাকা চাকা / গুলশান চাকা',
    nameEn: 'Dhaka Chaka AC Bus',
    stops: ['police plaza', 'gulshan 1', 'gulshan 2', 'natun bazar'],
    stopsBn: ['পুলিশ প্লাজা', 'গুলশান ১', 'গুলশান ২', 'নতুন বাজার']
  },
  {
    nameBn: 'আশিয়ান পরিবহন',
    nameEn: 'Ashian Paribahan',
    stops: ['gabtoli', 'technical', 'kallyanpur', 'shyamoli', 'asad gate', 'farmgate', 'jahangir gate', 'mohakhali', 'kakoli', 'banani', 'kuril', 'khilkhet', 'airport', 'uttara', 'abdullahpur'],
    stopsBn: ['গাবতলী', 'টেকনিক্যাল', 'কল্যাণপুর', 'শ্যামলী', 'আসাদ গেট', 'ফার্মগেট', 'জাহাঙ্গীর গেট', 'মহাখালী', 'কাকলী', 'বনানী', 'কুড়িল', 'খিলক্ষেত', 'এয়ারপোর্ট', 'উত্তরা', 'আবদুল্লাহপুর']
  },
  {
    nameBn: 'মৌমিতা পরিবহন',
    nameEn: 'Moumita Paribahan',
    stops: ['signboard', 'shonir akhra', 'jatrabari', 'sayedabad', 'gulistan', 'shahbagh', 'science lab', 'kalabagan', 'dhanmondi', 'dhanmondi 27', 'asad gate', 'mohammadpur', 'bosila'],
    stopsBn: ['সাইনবোর্ড', 'শনির আখড়া', 'যাত্রাবাড়ী', 'সায়েদাবাদ', 'গুলিস্তান', 'শাহবাগ', 'সায়েন্স ল্যাব', 'কলাবাগান', 'ধানমন্ডি', 'ধানমন্ডি ২৭', 'আসাদ গেট', 'মোহাম্মদপুর', 'বসিলা']
  },
  {
    nameBn: 'সাভার পরিবহন',
    nameEn: 'Savar Paribahan',
    stops: ['savar', 'hemayetpur', 'aminbazar', 'gabtoli', 'technical', 'kallyanpur', 'shyamoli', 'asad gate', 'farmgate', 'karwan bazar', 'shahbagh', 'gulistan'],
    stopsBn: ['সাভার', 'হেমায়েতপুর', 'আমিনবাজার', 'গাবতলী', 'টেকনিক্যাল', 'কল্যাণপুর', 'শ্যামলী', 'আসাদ গেট', 'ফার্মগেট', 'কারওয়ান বাজার', 'শাহবাগ', 'গুলিস্তান']
  },
  {
    nameBn: 'হিমাচল পরিবহন',
    nameEn: 'Himachol Paribahan',
    stops: ['mirpur 12', 'mirpur 10', 'kochukhet', 'banani', 'gulshan 2', 'badda', 'rampura'],
    stopsBn: ['মিরপুর ১২', 'মিরপুর ১০', 'কচুক্ষেত', 'বনানী', 'গুলশান ২', 'বাড্ডা', 'রামপুরা']
  },
  {
    nameBn: 'মিরপুর ইউনাইটেড',
    nameEn: 'Mirpur United',
    stops: ['mirpur 1', 'mirpur 2', 'mirpur 10', 'mirpur 11', 'kalshi', 'ecb', 'kuril', 'natun bazar', 'badda'],
    stopsBn: ['মিরপুর ১', 'মিরপুর ২', 'মিরপুর ১০', 'মিরপুর ১১', 'কালশী', 'ইসিবি', 'কুড়িল', 'নতুন বাজার', 'বাড্ডা']
  },
  {
    nameBn: 'গাজীপুর পরিবহন',
    nameEn: 'Gazipur Paribahan',
    stops: ['gazipur chowrasta', 'tongi', 'abdullahpur', 'uttara', 'airport', 'khilkhet', 'kuril', 'banani', 'mohakhali', 'nabisco', 'satrasta', 'mogbazar', 'kakrail', 'gulistan', 'motijheel'],
    stopsBn: ['গাজীপুর চৌরাস্তা', 'টঙ্গী', 'আবদুল্লাহপুর', 'উত্তরা', 'এয়ারপোর্ট', 'খিলক্ষেত', 'কুড়িল', 'বনানী', 'মহাখালী', 'নাবিস্কো', 'সাতরাস্তা', 'মগবাজার', 'কাকরাইল', 'গুলিস্তান', 'মতিঝিল']
  },
  {
    nameBn: 'আল মক্কা পরিবহন',
    nameEn: 'Al Mokka Paribahan',
    stops: ['gabtoli', 'technical', 'kallyanpur', 'shyamoli', 'asad gate', 'kalabagan', 'science lab', 'new market', 'azimpur', 'motijheel'],
    stopsBn: ['গাবতলী', 'টেকনিক্যাল', 'কল্যাণপুর', 'শ্যামলী', 'আসাদ গেট', 'কলাবাগান', 'সায়েন্স ল্যাব', 'নিউ মার্কেট', 'আজিমপুর', 'মতিঝিল']
  },
  {
    nameBn: 'রইস পরিবহন',
    nameEn: 'Rois Paribahan',
    stops: ['bosila', 'mohammadpur', 'asad gate', 'farmgate', 'jahangir gate', 'mohakhali', 'banani', 'kuril', 'khilkhet', 'airport', 'uttara', 'abdullahpur'],
    stopsBn: ['বসিলা', 'মোহাম্মদপুর', 'আসাদ গেট', 'ফার্মগেট', 'জাহাঙ্গীর গেট', 'মহাখালী', 'বনানী', 'কুড়িল', 'খিলক্ষেত', 'এয়ারপোর্ট', 'উত্তরা', 'আবদুল্লাহপুর']
  },
  {
    nameBn: 'বন্ধন / উৎসব পরিবহন',
    nameEn: 'Bandhan / Utshob Paribahan',
    stops: ['gulistan', 'sayedabad', 'jatrabari', 'shonir akhra', 'signboard', 'chittagong road', 'chashara'],
    stopsBn: ['গুলিস্তান', 'সায়েদাবাদ', 'যাত্রাবাড়ী', 'শনির আখড়া', 'সাইনবোর্ড', 'চিটাগাং রোড', 'চাষাড়া']
  }
];

export const CHITTAGONG_BUS_ROUTES: BusRouteInfo[] = [
  {
    nameBn: '১০ নম্বর বাস',
    nameEn: 'Route 10 Bus',
    stops: ['kalurghat', 'bahaddarhat', 'muradpur', '2 no gate', 'gec', 'lalkhan bazar', 'tigerpass', 'dewanhat', 'agrabad', 'barik building', 'cepz', 'patenga', 'sea beach'],
    stopsBn: ['কালুরঘাট', 'বহদ্দারহাট', 'মুরাদপুর', '২ নং গেট', 'জিইসি মোড়', 'লালখান বাজার', 'টাইগারপাস', 'দেওয়ানহাট', 'আগ্রাবাদ', 'বারিক বিল্ডিং', 'চট্টগ্রাম ইপিজেড', 'পতেঙ্গা', 'সী বিচ']
  },
  {
    nameBn: '৪ নম্বর বাস',
    nameEn: 'Route 4 Bus',
    stops: ['new market', 'kotwali', 'anderkilla', 'chawkbazar', 'bahaddarhat', 'kalurghat'],
    stopsBn: ['নিউ মার্কেট', 'কোতোয়ালী', 'আন্দরকিল্লা', 'চকবাজার', 'বহদ্দারহাট', 'কালুরঘাট']
  },
  {
    nameBn: '৭ নম্বর বাস',
    nameEn: 'Route 7 Bus',
    stops: ['bhatiari', 'ak khan', 'alankar', 'halishahar', 'naya bazar', 'barik building', 'agrabad'],
    stopsBn: ['ভাটিয়ারী', 'এ কে খান গেট', 'অলংকার মোড়', 'হালিশহর', 'নয়া বাজার', 'বারিক বিল্ডিং', 'আগ্রাবাদ']
  },
  {
    nameBn: '৩ নম্বর বাস',
    nameEn: 'Route 3 Bus',
    stops: ['oxygen', 'muradpur', '2 no gate', 'gec', 'tigerpass', 'dewanhat', 'agrabad', 'cepz', 'patenga', 'sea beach'],
    stopsBn: ['অক্সিজেন মোড়', 'মুরাদপুর', '২ নং গেট', 'জিইসি মোড়', 'টাইগারপাস', 'দেওয়ানহাট', 'আগ্রাবাদ', 'চট্টগ্রাম ইপিজেড', 'পতেঙ্গা', 'সী বিচ']
  },
  {
    nameBn: '৮ নম্বর বাস',
    nameEn: 'Route 8 Bus',
    stops: ['new market', 'tigerpass', 'lalkhan bazar', 'gec', '2 no gate', 'muradpur', 'bayezid', 'oxygen'],
    stopsBn: ['নিউ মার্কেট', 'টাইগারপাস', 'লালখান বাজার', 'জিইসি মোড়', '২ নং গেট', 'মুরাদপুর', 'বায়েজিদ', 'অক্সিজেন মোড়']
  }
];

export const INTER_DISTRICT_TERMINALS: Record<string, { terminalBn: string; terminalEn: string; coachesBn: string[] }> = {
  // Chattogram Division
  chattogram: { terminalBn: 'সায়েদাবাদ / আরামবাগ বাস টার্মিনাল', terminalEn: 'Sayedabad / Arambagh', coachesBn: ['শ্যামলী এন আর', 'হানিফ এন্টারপ্রাইজ', 'সেন্টমার্টিন ট্রাভেলস', 'সৌদিয়া', 'গ্রীন লাইন'] },
  rangamati: { terminalBn: 'সায়েদাবাদ / ফকিরাপুল বাস টার্মিনাল', terminalEn: 'Sayedabad / Fakirapool', coachesBn: ['শ্যামলী পরিবহন', 'সেন্টমার্টিন পরিবহন', 'হানিফ এন্টারপ্রাইজ', 'এস আলম'] },
  coxsbazar: { terminalBn: 'সায়েদাবাদ / আরামবাগ বাস টার্মিনাল', terminalEn: 'Sayedabad / Arambagh', coachesBn: ['সেন্টমার্টিন ট্রাভেলস', 'শ্যামলী', 'হানিফ', 'দেশ ট্রাভেলস', 'গ্রীন লাইন'] },
  cumilla: { terminalBn: 'সায়েদাবাদ বাস টার্মিনাল', terminalEn: 'Sayedabad', coachesBn: ['তিশা প্লাস', 'এশিয়া এয়ারকন', 'রয়েল কোচ'] },
  feni: { terminalBn: 'সায়েদাবাদ বাস টার্মিনাল', terminalEn: 'Sayedabad', coachesBn: ['স্টার লাইন', 'এনা', 'শ্যামলী'] },
  bandarban: { terminalBn: 'সায়েদাবাদ / কলাবাগান', terminalEn: 'Sayedabad / Kalabagan', coachesBn: ['শ্যামলী', 'হানিফ', 'সেন্টমার্টিন', 'সৌদিয়া'] },
  khagrachhari: { terminalBn: 'সায়েদাবাদ / গাবতলী', terminalEn: 'Sayedabad / Gabtoli', coachesBn: ['শান্তি পরিবহন', 'শ্যামলী', 'সেন্টমার্টিন', 'হানিফ'] },
  noakhali: { terminalBn: 'সায়েদাবাদ বাস টার্মিনাল', terminalEn: 'Sayedabad', coachesBn: ['একুশে এক্সপ্রেস', 'লাল সবুজ', 'হানিফ'] },
  chandpur: { terminalBn: 'সায়েদাবাদ / সদরঘাট লঞ্চ টার্মিনাল', terminalEn: 'Sayedabad / Sadarghat', coachesBn: ['পদ্মা এক্সপ্রেস', 'আল আরাফা', 'বিলাসবহুল লঞ্চ (এমভি)'] },
  brahmanbaria: { terminalBn: 'সায়েদাবাদ বাস টার্মিনাল', terminalEn: 'Sayedabad', coachesBn: ['সোহেল পরিবহন', 'তিতাস', 'লাকসাম'] },

  // Sylhet Division
  sylhet: { terminalBn: 'সায়েদাবাদ / মহাখালী বাস টার্মিনাল', terminalEn: 'Sayedabad / Mohakhali', coachesBn: ['এনা পরিবহন', 'শ্যামলী', 'গ্রীন লাইন', 'লন্ডন এক্সপ্রেস', 'হানিফ'] },
  moulvibazar: { terminalBn: 'সায়েদাবাদ বাস টার্মিনাল', terminalEn: 'Sayedabad', coachesBn: ['এনা পরিবহন', 'শ্যামলী', 'হানিফ'] },
  habiganj: { terminalBn: 'সায়েদাবাদ / মহাখালী বাস টার্মিনাল', terminalEn: 'Sayedabad / Mohakhali', coachesBn: ['এনা পরিবহন', 'দিগন্ত পরিবহন', 'মডার্ণ লাইন'] },
  sunamganj: { terminalBn: 'সায়েদাবাদ বাস টার্মিনাল', terminalEn: 'Sayedabad', coachesBn: ['এনা পরিবহন', 'শ্যামলী', 'মামুন এন্টারপ্রাইজ'] },

  // Rajshahi Division
  rajshahi: { terminalBn: 'গাবতলী / কল্যাণপুর বাস টার্মিনাল', terminalEn: 'Gabtoli / Kalyanpur', coachesBn: ['দেশ ট্রাভেলস', 'ন্যাশনাল ট্রাভেলস', 'হানিফ', 'শ্যামলী', 'একতা'] },
  bogura: { terminalBn: 'গাবতলী / মহাখালী বাস টার্মিনাল', terminalEn: 'Gabtoli / Mohakhali', coachesBn: ['শ্যামলী', 'হানিফ', 'শাহ ফতেহ আলী', 'এস আর ট্রাভেলস'] },
  pabna: { terminalBn: 'গাবতলী বাস টার্মিনাল', terminalEn: 'Gabtoli', coachesBn: ['পাবনা এক্সপ্রেস', 'শ্যামলী', 'সি-লাইন'] },
  sirajganj: { terminalBn: 'মহাখালী / গাবতলী বাস টার্মিনাল', terminalEn: 'Mohakhali / Gabtoli', coachesBn: ['এসআই এন্টারপ্রাইজ', 'অভি ক্লাসিক', 'শ্যামলী'] },
  natore: { terminalBn: 'গাবতলী / কল্যাণপুর বাস টার্মিনাল', terminalEn: 'Gabtoli / Kalyanpur', coachesBn: ['দেশ ট্রাভেলস', 'ন্যাশনাল ট্রাভেলস', 'হানিফ'] },

  // Khulna Division
  khulna: { terminalBn: 'সায়েদাবাদ / গাবতলী বাস টার্মিনাল', terminalEn: 'Sayedabad / Gabtoli', coachesBn: ['টুঙ্গিপাড়া এক্সপ্রেস', 'হানিফ', 'গ্রীন লাইন', 'ঈগল পরিবহন', 'সোহাগ'] },
  jashore: { terminalBn: 'সায়েদাবাদ / গাবতলী বাস টার্মিনাল', terminalEn: 'Sayedabad / Gabtoli', coachesBn: ['গ্রীন লাইন', 'হানিফ', 'শ্যামলী', 'সোহাগ'] },
  kushtia: { terminalBn: 'গাবতলী / কল্যাণপুর বাস টার্মিনাল', terminalEn: 'Gabtoli / Kalyanpur', coachesBn: ['এস বি পরিবহন', 'শ্যামলী', 'হানিফ'] },

  // Barishal Division
  barishal: { terminalBn: 'সায়েদাবাদ / কেরানীগঞ্জ বাস টার্মিনাল', terminalEn: 'Sayedabad / Keraniganj', coachesBn: ['সাকুরা পরিবহন', 'হানিফ', 'গ্রীন লাইন', 'ঈগল', 'বিআরটিসি'] },
  patuakhali: { terminalBn: 'সায়েদাবাদ বাস টার্মিনাল', terminalEn: 'Sayedabad', coachesBn: ['সাকুরা পরিবহন', 'কুয়াকাটা এক্সপ্রেস', 'হানিফ'] },

  // Rangpur Division
  rangpur: { terminalBn: 'গাবতলী / মহাখালী বাস টার্মিনাল', terminalEn: 'Gabtoli / Mohakhali', coachesBn: ['এস আর ট্রাভেলস', 'হানিফ', 'শ্যামলী', 'আগমনী এক্সপ্রেস'] },
  dinajpur: { terminalBn: 'গাবতলী বাস টার্মিনাল', terminalEn: 'Gabtoli', coachesBn: ['নাবিল পরিবহন', 'এস আর ট্রাভেলস', 'হানিফ', 'শ্যামলী'] },

  // Mymensingh Division
  mymensingh: { terminalBn: 'মহাখালী বাস টার্মিনাল', terminalEn: 'Mohakhali', coachesBn: ['এনা পরিবহন', 'শৌখিন এক্সপ্রেস', 'আলম এশিয়া'] },
  tangail: { terminalBn: 'মহাখালী / গাবতলী বাস টার্মিনাল', terminalEn: 'Mohakhali / Gabtoli', coachesBn: ['নিরালা সুপার', 'সকাল সন্ধ্যা', 'ঝটিকা'] },
  faridpur: { terminalBn: 'গাবতলী / সায়েদাবাদ বাস টার্মিনাল', terminalEn: 'Gabtoli / Sayedabad', coachesBn: ['গোল্ডেন লাইন', 'হানিফ', 'সাকুরা'] }
};

export const DISTRICT_OUTBOUND_TERMINALS: Record<string, { terminalBn: string; coachesBn: string[] }> = {
  chattogram: { terminalBn: 'এ কে খান / দামপাড়া / কদমতলী বাস টার্মিনাল', coachesBn: ['হানিফ এন্টারপ্রাইজ', 'শ্যামলী এন আর', 'সৌদিয়া', 'এস আলম', 'গ্রীন লাইন'] },
  coxsbazar: { terminalBn: 'লারপাড়া কেন্দ্রীয় বাস টার্মিনাল (কক্সবাজার)', coachesBn: ['সেন্টমার্টিন ট্রাভেলস', 'শ্যামলী', 'হানিফ', 'দেশ ট্রাভেলস', 'সৌদিয়া'] },
  sylhet: { terminalBn: 'কদমতলী কেন্দ্রীয় বাস টার্মিনাল (সিলেট)', coachesBn: ['এনা পরিবহন', 'হানিফ', 'শ্যামলী', 'লন্ডন এক্সপ্রেস', 'গ্রীন লাইন'] },
  rajshahi: { terminalBn: 'শিরোইল / নওদাপাড়া বাস টার্মিনাল (রাজশাহী)', coachesBn: ['দেশ ট্রাভেলস', 'ন্যাশনাল ট্রাভেলস', 'হানিফ', 'শ্যামলী'] },
  khulna: { terminalBn: 'সোনাডাঙ্গা কেন্দ্রীয় বাস টার্মিনাল (খুলনা)', coachesBn: ['টুঙ্গিপাড়া এক্সপ্রেস', 'হানিফ', 'সোহাগ', 'ঈগল', 'গ্রীন লাইন'] },
  barishal: { terminalBn: 'নথুল্লাবাদ / রূপাতলী বাস টার্মিনাল (বরিশাল)', coachesBn: ['সাকুরা পরিবহন', 'হানিফ', 'ঈগল', 'বিআরটিসি'] },
  rangpur: { terminalBn: 'কামারপাড়া / মডার্ন মোড় বাস টার্মিনাল (রংপুর)', coachesBn: ['এস আর ট্রাভেলস', 'হানিফ', 'শ্যামলী', 'নাবিল'] },
  mymensingh: { terminalBn: 'মাসকান্দা / পাটগুদাম বাস টার্মিনাল (ময়মনসিংহ)', coachesBn: ['এনা পরিবহন', 'শৌখিন এক্সপ্রেস', 'আলম এশিয়া'] },
  cumilla: { terminalBn: 'শাসনগাছা / জাঙ্গালিয়া / পদুয়ার বাজার (কুমিল্লা)', coachesBn: ['তিশা প্লাস', 'এশিয়া এয়ারকন', 'রয়েল কোচ'] },
  bogura: { terminalBn: 'চারমাথা / ঠনঠনিয়া বাস টার্মিনাল (বগুড়া)', coachesBn: ['শাহ ফতেহ আলী', 'এস আর ট্রাভেলস', 'শ্যামলী', 'হানিফ'] },
  rangamati: { terminalBn: 'ভেদভেদী কেন্দ্রীয় বাস টার্মিনাল (রাঙ্গামাটি)', coachesBn: ['শ্যামলী পরিবহন', 'সেন্টমার্টিন', 'হানিফ', 'এস আলম', 'পাহাড়িকা'] },
  jashore: { terminalBn: 'মনিহার / কেন্দ্রীয় বাস টার্মিনাল (যশোর)', coachesBn: ['সোহাগ', 'গ্রীন লাইন', 'হানিফ', 'ঈগল'] },
  feni: { terminalBn: 'মহিপাল ফ্লাইওভার বাস টার্মিনাল (ফেনী)', coachesBn: ['স্টার লাইন', 'এনা', 'শ্যামলী'] },
  tangail: { terminalBn: 'নতুন বাস টার্মিনাল / এলেঙ্গা (টাঙ্গাইল)', coachesBn: ['নিরালা সুপার', 'সকাল সন্ধ্যা', 'শ্যামলী'] }
};
