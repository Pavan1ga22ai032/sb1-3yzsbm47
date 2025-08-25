import { Location } from '../types';

export const locations: Location[] = [
  // Forest & Deforestation (25 places)
  { id: '1', name: 'Sundarbans', lat: 21.9497, lon: 89.1833, category: 'forest', state: 'West Bengal' },
  { id: '2', name: 'Simlipal', lat: 21.6333, lon: 86.4333, category: 'forest', state: 'Odisha' },
  { id: '3', name: 'Saranda Forest', lat: 22.2500, lon: 85.3167, category: 'forest', state: 'Jharkhand' },
  { id: '4', name: 'Western Ghats Karnataka', lat: 13.4167, lon: 75.0833, category: 'forest', state: 'Karnataka' },
  { id: '5', name: 'Aravalli Hills', lat: 27.6167, lon: 76.3667, category: 'forest', state: 'Haryana' },
  { id: '6', name: 'Nallamala Forest', lat: 15.7333, lon: 78.9167, category: 'forest', state: 'Andhra Pradesh' },
  { id: '7', name: 'Dandeli Forest', lat: 15.2667, lon: 74.6167, category: 'forest', state: 'Karnataka' },
  { id: '8', name: 'Bastar Forest', lat: 19.3167, lon: 81.9500, category: 'forest', state: 'Chhattisgarh' },
  { id: '9', name: 'Melghat', lat: 21.3833, lon: 77.2167, category: 'forest', state: 'Maharashtra' },
  { id: '10', name: 'Mizoram Hills', lat: 23.7333, lon: 92.7167, category: 'forest', state: 'Mizoram' },
  { id: '11', name: 'Garo Hills', lat: 25.5833, lon: 90.2333, category: 'forest', state: 'Meghalaya' },
  { id: '12', name: 'Khasi Hills', lat: 25.4667, lon: 91.8833, category: 'forest', state: 'Meghalaya' },
  { id: '13', name: 'Jaintia Hills', lat: 25.4500, lon: 92.2000, category: 'forest', state: 'Meghalaya' },
  { id: '14', name: 'Namdapha', lat: 27.5167, lon: 96.4167, category: 'forest', state: 'Arunachal Pradesh' },
  { id: '15', name: 'Dibang Valley', lat: 28.2000, lon: 95.7833, category: 'forest', state: 'Arunachal Pradesh' },
  { id: '16', name: 'Andaman & Nicobar Islands', lat: 11.7401, lon: 92.6586, category: 'forest', state: 'Andaman & Nicobar' },
  { id: '17', name: 'Silent Valley', lat: 11.0833, lon: 76.4167, category: 'forest', state: 'Kerala' },
  { id: '18', name: 'Satpura Forests', lat: 22.4833, lon: 78.2333, category: 'forest', state: 'Madhya Pradesh' },
  { id: '19', name: 'Jashpur Forests', lat: 22.8833, lon: 84.1333, category: 'forest', state: 'Chhattisgarh' },
  { id: '20', name: 'Palamu Tiger Reserve', lat: 24.0167, lon: 84.0500, category: 'forest', state: 'Jharkhand' },
  { id: '21', name: 'Balaghat Forest', lat: 21.8000, lon: 80.1833, category: 'forest', state: 'Madhya Pradesh' },
  { id: '22', name: 'North Bengal Terai Forests', lat: 26.7167, lon: 88.4167, category: 'forest', state: 'West Bengal' },
  { id: '23', name: 'Dampa Tiger Reserve', lat: 23.6333, lon: 92.4167, category: 'forest', state: 'Mizoram' },
  { id: '24', name: 'Bhitarkanika', lat: 20.7167, lon: 86.9000, category: 'forest', state: 'Odisha' },
  { id: '25', name: 'Nagaland Hills', lat: 26.1584, lon: 94.5624, category: 'forest', state: 'Nagaland' },

  // Illegal Mining (25 places)
  { id: '26', name: 'Bellary Iron Ore', lat: 15.1394, lon: 76.9214, category: 'mining', state: 'Karnataka' },
  { id: '27', name: 'Sandur', lat: 15.1167, lon: 76.5500, category: 'mining', state: 'Karnataka' },
  { id: '28', name: 'Dantewada', lat: 18.8833, lon: 81.3500, category: 'mining', state: 'Chhattisgarh' },
  { id: '29', name: 'Korba Coal', lat: 22.3500, lon: 82.7000, category: 'mining', state: 'Chhattisgarh' },
  { id: '30', name: 'Keonjhar Iron Ore', lat: 21.6333, lon: 85.5833, category: 'mining', state: 'Odisha' },
  { id: '31', name: 'Sundargarh', lat: 22.1167, lon: 84.0167, category: 'mining', state: 'Odisha' },
  { id: '32', name: 'Angul Coal', lat: 20.8500, lon: 85.1000, category: 'mining', state: 'Odisha' },
  { id: '33', name: 'Jharia Coal', lat: 23.7833, lon: 86.4167, category: 'mining', state: 'Jharkhand' },
  { id: '34', name: 'Dhanbad Coal', lat: 23.8000, lon: 86.4333, category: 'mining', state: 'Jharkhand' },
  { id: '35', name: 'Hazaribagh Mica', lat: 24.0167, lon: 85.3667, category: 'mining', state: 'Jharkhand' },
  { id: '36', name: 'Giridih Mica', lat: 24.1833, lon: 86.3000, category: 'mining', state: 'Jharkhand' },
  { id: '37', name: 'Koderma Mica', lat: 24.4667, lon: 85.5833, category: 'mining', state: 'Jharkhand' },
  { id: '38', name: 'Sonbhadra', lat: 24.2000, lon: 83.0667, category: 'mining', state: 'Uttar Pradesh' },
  { id: '39', name: 'Banda Sand Mining', lat: 25.4833, lon: 80.3333, category: 'mining', state: 'Uttar Pradesh' },
  { id: '40', name: 'Yamuna River Belt', lat: 28.6139, lon: 77.2090, category: 'mining', state: 'Delhi' },
  { id: '41', name: 'Chambal River Basin', lat: 25.9700, lon: 79.0000, category: 'mining', state: 'Madhya Pradesh' },
  { id: '42', name: 'Bhiwani Stone Mining', lat: 28.7833, lon: 76.1333, category: 'mining', state: 'Haryana' },
  { id: '43', name: 'Aravalli Stone Mining', lat: 26.9167, lon: 75.8000, category: 'mining', state: 'Rajasthan' },
  { id: '44', name: 'Jaisalmer Limestone', lat: 26.9157, lon: 70.9083, category: 'mining', state: 'Rajasthan' },
  { id: '45', name: 'Ratnagiri Bauxite', lat: 16.9833, lon: 73.3000, category: 'mining', state: 'Maharashtra' },
  { id: '46', name: 'Goa Iron Ore', lat: 15.2993, lon: 74.1240, category: 'mining', state: 'Goa' },
  { id: '47', name: 'Satara Sand Mining', lat: 17.6833, lon: 74.0167, category: 'mining', state: 'Maharashtra' },
  { id: '48', name: 'Nellore Mica', lat: 14.4333, lon: 79.9833, category: 'mining', state: 'Andhra Pradesh' },
  { id: '49', name: 'Kadapa Limestone', lat: 14.4667, lon: 78.8167, category: 'mining', state: 'Andhra Pradesh' },
  { id: '50', name: 'Bellampalli Coal', lat: 19.0500, lon: 79.4833, category: 'mining', state: 'Telangana' },

  // Water Body Shrinkage (25 places)
  { id: '51', name: 'Chilika Lake', lat: 19.7167, lon: 85.3167, category: 'water', state: 'Odisha' },
  { id: '52', name: 'Loktak Lake', lat: 24.5167, lon: 93.7833, category: 'water', state: 'Manipur' },
  { id: '53', name: 'Vembanad Lake', lat: 9.6000, lon: 76.4000, category: 'water', state: 'Kerala' },
  { id: '54', name: 'Kolleru Lake', lat: 16.7167, lon: 81.2833, category: 'water', state: 'Andhra Pradesh' },
  { id: '55', name: 'Sambhar Lake', lat: 26.9000, lon: 75.0833, category: 'water', state: 'Rajasthan' },
  { id: '56', name: 'Pulicat Lake', lat: 13.6667, lon: 80.2333, category: 'water', state: 'Tamil Nadu' },
  { id: '57', name: 'Dal Lake', lat: 34.1167, lon: 74.8667, category: 'water', state: 'Jammu & Kashmir' },
  { id: '58', name: 'Wular Lake', lat: 34.3833, lon: 74.6000, category: 'water', state: 'Jammu & Kashmir' },
  { id: '59', name: 'Hussain Sagar', lat: 17.4239, lon: 78.4738, category: 'water', state: 'Telangana' },
  { id: '60', name: 'Bellandur Lake', lat: 12.9333, lon: 77.6833, category: 'water', state: 'Karnataka' },
  { id: '61', name: 'Ulsoor Lake', lat: 12.9833, lon: 77.6167, category: 'water', state: 'Karnataka' },
  { id: '62', name: 'Powai Lake', lat: 19.1167, lon: 72.9000, category: 'water', state: 'Maharashtra' },
  { id: '63', name: 'Vihar Lake', lat: 19.1833, lon: 72.9167, category: 'water', state: 'Maharashtra' },
  { id: '64', name: 'Lonar Lake', lat: 19.9833, lon: 76.5000, category: 'water', state: 'Maharashtra' },
  { id: '65', name: 'Bhoj Wetland', lat: 23.2500, lon: 77.4167, category: 'water', state: 'Madhya Pradesh' },
  { id: '66', name: 'Shahpura Lake', lat: 23.2833, lon: 77.4000, category: 'water', state: 'Madhya Pradesh' },
  { id: '67', name: 'Ganga Floodplains UP', lat: 25.4358, lon: 81.8463, category: 'water', state: 'Uttar Pradesh' },
  { id: '68', name: 'Yamuna Floodplains Delhi', lat: 28.6139, lon: 77.2090, category: 'water', state: 'Delhi' },
  { id: '69', name: 'Sabarmati Riverfront', lat: 23.0333, lon: 72.6167, category: 'water', state: 'Gujarat' },
  { id: '70', name: 'Naini Lake', lat: 29.3833, lon: 79.4500, category: 'water', state: 'Uttarakhand' },
  { id: '71', name: 'Tehri Reservoir', lat: 30.3833, lon: 78.4833, category: 'water', state: 'Uttarakhand' },
  { id: '72', name: 'Umiam Lake', lat: 25.6667, lon: 91.9000, category: 'water', state: 'Meghalaya' },
  { id: '73', name: 'Rudrasagar Lake', lat: 23.5833, lon: 91.5000, category: 'water', state: 'Tripura' },
  { id: '74', name: 'Deepor Beel', lat: 26.1000, lon: 91.6167, category: 'water', state: 'Assam' },
  { id: '75', name: 'Harike Wetland', lat: 31.1667, lon: 74.9667, category: 'water', state: 'Punjab' },

  // Environmental Governance Issues (25 places)
  { id: '76', name: 'Delhi NCR', lat: 28.6139, lon: 77.2090, category: 'governance', state: 'Delhi' },
  { id: '77', name: 'Kanpur Ganga Pollution', lat: 26.4499, lon: 80.3319, category: 'governance', state: 'Uttar Pradesh' },
  { id: '78', name: 'Varanasi Ganga', lat: 25.3176, lon: 82.9739, category: 'governance', state: 'Uttar Pradesh' },
  { id: '79', name: 'Patna Ganga', lat: 25.5941, lon: 85.1376, category: 'governance', state: 'Bihar' },
  { id: '80', name: 'Rourkela Industrial', lat: 22.2604, lon: 84.8536, category: 'governance', state: 'Odisha' },
  { id: '81', name: 'Paradip Port', lat: 20.3167, lon: 86.6167, category: 'governance', state: 'Odisha' },
  { id: '82', name: 'Vishakhapatnam Industrial', lat: 17.6868, lon: 83.2185, category: 'governance', state: 'Andhra Pradesh' },
  { id: '83', name: 'Hyderabad Lakes', lat: 17.3850, lon: 78.4867, category: 'governance', state: 'Telangana' },
  { id: '84', name: 'Chennai Rivers', lat: 13.0827, lon: 80.2707, category: 'governance', state: 'Tamil Nadu' },
  { id: '85', name: 'Tiruppur Textiles', lat: 11.1085, lon: 77.3411, category: 'governance', state: 'Tamil Nadu' },
  { id: '86', name: 'Mangalore Industrial', lat: 12.9141, lon: 74.8560, category: 'governance', state: 'Karnataka' },
  { id: '87', name: 'Panaji Coastal', lat: 15.4909, lon: 73.8278, category: 'governance', state: 'Goa' },
  { id: '88', name: 'Mumbai Mithi River', lat: 19.0760, lon: 72.8777, category: 'governance', state: 'Maharashtra' },
  { id: '89', name: 'Thane Creek', lat: 19.2183, lon: 72.9781, category: 'governance', state: 'Maharashtra' },
  { id: '90', name: 'Pune Mula-Mutha', lat: 18.5204, lon: 73.8567, category: 'governance', state: 'Maharashtra' },
  { id: '91', name: 'Nagpur Industrial', lat: 21.1458, lon: 79.0882, category: 'governance', state: 'Maharashtra' },
  { id: '92', name: 'Bhopal Union Carbide', lat: 23.2599, lon: 77.4126, category: 'governance', state: 'Madhya Pradesh' },
  { id: '93', name: 'Indore Waste Management', lat: 22.7196, lon: 75.8577, category: 'governance', state: 'Madhya Pradesh' },
  { id: '94', name: 'Surat Industrial', lat: 21.1702, lon: 72.8311, category: 'governance', state: 'Gujarat' },
  { id: '95', name: 'Ankleshwar Chemical', lat: 21.6333, lon: 73.0167, category: 'governance', state: 'Gujarat' },
  { id: '96', name: 'Jamnagar Refinery', lat: 22.4707, lon: 70.0577, category: 'governance', state: 'Gujarat' },
  { id: '97', name: 'Ludhiana Budha Nala', lat: 30.9010, lon: 75.8573, category: 'governance', state: 'Punjab' },
  { id: '98', name: 'Amritsar Golden Temple', lat: 31.6340, lon: 74.8723, category: 'governance', state: 'Punjab' },
  { id: '99', name: 'Jaipur Aravalli', lat: 26.9124, lon: 75.7873, category: 'governance', state: 'Rajasthan' },
  { id: '100', name: 'Lucknow Gomti River', lat: 26.8467, lon: 80.9462, category: 'governance', state: 'Uttar Pradesh' }
];

export const getCategoryIcon = (category: string): string => {
  switch (category) {
    case 'forest': return '🌳';
    case 'mining': return '⛏';
    case 'water': return '💧';
    case 'governance': return '🏛';
    default: return '📍';
  }
};

export const getCategoryName = (category: string): string => {
  switch (category) {
    case 'forest': return 'Forest & Deforestation';
    case 'mining': return 'Illegal Mining';
    case 'water': return 'Water Body Shrinkage';
    case 'governance': return 'Environmental Governance Issues';
    default: return 'Unknown';
  }
};