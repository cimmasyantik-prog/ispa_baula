import React, { useState, useEffect } from 'react';

/**
 * PENGATURAN API GOOGLE APPS SCRIPT
 */
const APPS_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbwkrl_gRcO49ZvQw1dbzMQio9aRWafkbnKpjizHJQKfUUVBe7N_x3eFWRtzYb5Pay6Q4A/exec";

const Icons = {
  Dashboard: ({className="w-5 h-5"}) => <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3v18"/><path d="M3 21h18"/><path d="M5 21V7a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v14"/><path d="M9 12h6"/><path d="M12 9v6"/></svg>,
  Pasien: ({className="w-5 h-5"}) => <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4.8 2.3A.3.3 0 1 0 5 2H4a2 2 0 0 0-2 2v5a6 6 0 0 0 6 6v0a6 6 0 0 0 6-6V4a2 2 0 0 0-2-2h-1a.2.2 0 1 0 .3.3"/><path d="M8 15v1a6 6 0 0 0 6 6v0a6 6 0 0 0 6-6v-4"/><circle cx="20" cy="10" r="2"/></svg>,
  Training: ({className="w-5 h-5"}) => <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5V19A9 3 0 0 0 21 19V5"/><path d="M3 12A9 3 0 0 0 21 12"/><path d="M10 13h4"/><path d="M12 11v4"/></svg>,
  Prediksi: ({className="w-5 h-5"}) => <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2v6"/><path d="M7.5 8c-2.5 0-4.5 2-4.5 4.5v6c0 1.5 1.5 2.5 3 2.5h1c1 0 2-1 2-2v-7c0-1-1-2-1.5-4z"/><path d="M16.5 8c2.5 0 4.5 2 4.5 4.5v6c0 1.5-1.5 2.5-3 2.5h-1c-1 0-2-1-2-2v-7c0-1 1-2 1.5-4z"/></svg>,
  Hasil: ({className="w-5 h-5"}) => <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="M15 2H9a1 1 0 0 0-1 1v2a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1V3a1 1 0 0 0-1-1Z"/><path d="M10 13h4"/><path d="M12 11v4"/></svg>,
  Perhitungan: ({className="w-5 h-5"}) => <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M8.5 2h7"/><path d="M10 2v10.5l-5 8c-.4.7.1 1.5.9 1.5h12.2c.8 0 1.3-.8.9-1.5l-5-8V2"/><path d="M6 14h12"/></svg>,
  Laporan: ({className="w-5 h-5"}) => <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><path d="M10 14h4"/><path d="M12 12v4"/></svg>,
  Pengguna: ({className="w-5 h-5"}) => <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="8" r="5"/><path d="M20 21a8 8 0 0 0-16 0"/><path d="M12 13v4"/><path d="M10 15h4"/></svg>,
  LogOut: ({className="w-5 h-5"}) => <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>,
  Menu: ({className="w-6 h-6"}) => <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/></svg>,
  HeartPulse: ({className="w-5 h-5"}) => <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/><polyline points="2.5 11 7 11 9 6 13 18 15 11 20.5 11"/></svg>,
  UserCircle: ({className="w-5 h-5"}) => <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="7" r="4"/><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/></svg>,
  ArrowLeft: ({className="w-5 h-5"}) => <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>,
  MedicalShield: ({className="w-5 h-5"}) => <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M8 11h8"/><path d="M12 7v8"/></svg>,
  LungsBig: ({className="w-24 h-24 text-blue-500 opacity-80"}) => <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2v6"/><path d="M7.5 8c-2.5 0-4.5 2-4.5 4.5v6c0 1.5 1.5 2.5 3 2.5h1c1 0 2-1 2-2v-7c0-1-1-2-1.5-4z"/><path d="M16.5 8c2.5 0 4.5 2 4.5 4.5v6c0 1.5-1.5 2.5-3 2.5h-1c-1 0-2-1-2-2v-7c0-1 1-2 1.5-4z"/></svg>,
  Activity: ({className="w-5 h-5"}) => <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>,
  Plus: ({className="w-5 h-5"}) => <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>,
  Close: ({className="w-5 h-5"}) => <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>,
  Edit: ({className="w-4 h-4"}) => <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z"/></svg>,
  Trash: ({className="w-4 h-4"}) => <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><line x1="10" y1="11" x2="10" y2="17"/><line x1="14" y1="11" x2="14" y2="17"/></svg>,
  AlertTriangle: ({className="w-6 h-6"}) => <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
};

const fallbackTrainingData = [
  { id: 1, umur: 'Balita', jk: 'Perempuan', gejala: 'Batuk, Pilek', lingkungan: 'Lembab', rokok: 'Ya', gizi: 'Kurang', hasil: 'Tinggi' },
  { id: 2, umur: 'Anak-anak', jk: 'Laki-laki', gejala: 'Batuk, Demam', lingkungan: 'Berpolusi', rokok: 'Ya', gizi: 'Baik', hasil: 'Sedang' }
];
const fallbackPatientData = [
  { id: 1, nama: 'Ananda Putri', umur: 'Balita', jk: 'Perempuan', gejala: 'Batuk, Pilek', lingkungan: 'Lembab', hasil: 'Ringan' }
];
const fallbackHistoryData = [];
const fallbackUserData = [
  { id: 1, nama: 'Administrator', username: 'admin', password: '123', peran: 'Admin' },
  { id: 2, nama: 'Petugas', username: 'petugas', password: '123', peran: 'Petugas' }
];

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentUser, setCurrentUser] = useState(null); 
  const [currentView, setCurrentView] = useState('dashboard');
  const [history, setHistory] = useState(['dashboard']); 
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [appMessage, setAppMessage] = useState(null); 
  
  const [trainingData, setTrainingData] = useState([]);
  const [patientData, setPatientData] = useState([]);
  const [historyData, setHistoryData] = useState([]); 
  const [userData, setUserData] = useState([]); 
  const [isLoading, setIsLoading] = useState(false);
  
  const [dashboardStats, setDashboardStats] = useState({
    pasien: 0, training: 0, totalPrediksi: 0, kasusTinggi: 0, kasusSedang: 0, kasusRendah: 0
  });

  const defaultFormData = { umur: 'Balita', jk: 'Laki-laki', gejala: 'Batuk, Pilek', lingkungan: 'Lembab', rokok: 'Ya', gizi: 'Kurang' };
  
  // Mengubah struktur menjadi List untuk mendukung multi-prediksi
  const [formDataList, setFormDataList] = useState([{ id: Date.now(), ...defaultFormData }]);
  const [predictionResult, setPredictionResult] = useState([]);
  const [calcDetails, setCalcDetails] = useState([]);

  const sendDataToSheets = (actionName, payloadData) => {
    if (!APPS_SCRIPT_URL) return;
    
    const safePayloadData = {
      action: actionName,
      sheetName: payloadData.sheetName,
      ...payloadData,
      ID: payloadData.id,
      Nama: payloadData.nama,
      Username: payloadData.username,
      Password: payloadData.password,
      Peran: payloadData.peran,
      Umur: payloadData.umur,
      JK: payloadData.jk,
      Gejala: payloadData.gejala,
      Lingkungan: payloadData.lingkungan,
      Rokok: payloadData.rokok,
      Gizi: payloadData.gizi,
      Hasil: payloadData.hasil,
      Status: payloadData.hasil,
      Tanggal: payloadData.tanggal
    };
    
    const payload = new URLSearchParams();
    payload.append("data", JSON.stringify(safePayloadData));
    
    fetch(APPS_SCRIPT_URL, { method: 'POST', body: payload })
    .then(res => res.json())
    .then(res => console.log(`Data berhasil di-sinkronisasi!`))
    .catch(e => console.warn(`[Gagal] Sinkronisasi ${actionName}:`, e));
  };

  const normalizeIncomingData = (d) => ({
    id: d.id || d.ID || '', nama: d.nama || d.Nama || '', umur: d.umur || d.Umur || '',
    jk: d.jk || d.JK || '', gejala: d.gejala || d.Gejala || '', lingkungan: d.lingkungan || d.Lingkungan || '',
    rokok: d.rokok || d.Rokok || '', gizi: d.gizi || d.Gizi || '', hasil: d.hasil || d.Hasil || d.Status || d.status || '',
    tanggal: d.tanggal || d.Tanggal || '', username: d.username || d.Username || '', peran: d.peran || d.Peran || '',
    password: d.password || d.Password || ''
  });

  const showToast = (msg) => {
    setAppMessage(msg);
    setTimeout(() => setAppMessage(null), 3000);
  };

  useEffect(() => {
    if (isLoggedIn) {
      if (APPS_SCRIPT_URL) fetchDataFromGoogleSheets();
      else loadFallbackData();
    }
  }, [isLoggedIn]);

  const fetchDataFromGoogleSheets = async () => {
    setIsLoading(true);
    try {
      const [resTrain, resPat, resStats, resUsers] = await Promise.all([
        fetch(`${APPS_SCRIPT_URL}?action=getTrainingData`).then(res => res.json()),
        fetch(`${APPS_SCRIPT_URL}?action=getPatientData`).then(res => res.json()),
        fetch(`${APPS_SCRIPT_URL}?action=getDashboardStats`).then(res => res.json()),
        fetch(`${APPS_SCRIPT_URL}?action=getUsers`).then(res => res.json())
      ]);

      setTrainingData(resTrain && resTrain.length > 0 ? resTrain.map(normalizeIncomingData) : fallbackTrainingData);
      setPatientData(resPat && resPat.length > 0 ? resPat.map(normalizeIncomingData) : fallbackPatientData);
      setUserData(resUsers && resUsers.length > 0 ? resUsers.map(normalizeIncomingData) : fallbackUserData);
      if (resStats && !resStats.error) setDashboardStats(resStats);
    } catch (error) {
      console.warn("API Gagal, menggunakan data offline");
      loadFallbackData(); 
    } finally {
      setIsLoading(false);
    }
  };

  const loadFallbackData = () => {
    setTrainingData(fallbackTrainingData); setPatientData(fallbackPatientData);
    setUserData(fallbackUserData); setHistoryData(fallbackHistoryData);
    setDashboardStats({ pasien: fallbackPatientData.length, training: fallbackTrainingData.length, totalPrediksi: 0, kasusTinggi: 0, kasusSedang: 0, kasusRendah: 0 });
  };

  const navigateTo = (view) => {
    if (view === currentView) return;
    setHistory(prev => [...prev, view]); setCurrentView(view); setIsSidebarOpen(false); 
  };
  const goBack = () => {
    if (history.length <= 1) { setCurrentView('dashboard'); setHistory(['dashboard']); return; }
    const newHistory = [...history]; newHistory.pop(); setHistory(newHistory); setCurrentView(newHistory[newHistory.length - 1]);
  };

  const generateNewId = (dataArray) => dataArray.length > 0 ? Math.max(...dataArray.map(d => parseInt(d.id) || 0)) + 1 : 1;

  // HANDLER PASIEN
  const handleSavePatient = (data, isEdit) => {
    if (isEdit) {
      setPatientData(prev => prev.map(p => p.id === data.id ? data : p));
      sendDataToSheets('editPatient', data);
      showToast("Data Pasien berhasil diubah!");
    } else {
      const newPatient = { ...data, id: generateNewId(patientData) };
      setPatientData(prev => [...prev, newPatient]);
      setDashboardStats(prev => ({ ...prev, pasien: prev.pasien + 1 }));
      sendDataToSheets('savePatient', newPatient);
      showToast("Data Pasien berhasil ditambahkan!");
    }
  };
  const handleDeletePatient = (id) => {
    setPatientData(prev => prev.filter(p => p.id !== id));
    setDashboardStats(prev => ({ ...prev, pasien: Math.max(0, prev.pasien - 1) }));
    sendDataToSheets('deleteData', { sheetName: 'DataPasien', id: id });
  };

  // HANDLER TRAINING
  const handleSaveTraining = (data, isEdit) => {
    if (isEdit) {
      setTrainingData(prev => prev.map(t => t.id === data.id ? data : t));
      sendDataToSheets('editTraining', data);
      showToast("Data Training berhasil diubah!");
    } else {
      const newTrain = { ...data, id: generateNewId(trainingData) };
      setTrainingData(prev => [...prev, newTrain]);
      setDashboardStats(prev => ({ ...prev, training: prev.training + 1 }));
      sendDataToSheets('saveTraining', newTrain);
      showToast("Data Training berhasil ditambahkan!");
    }
  };
  const handleDeleteTraining = (id) => {
    setTrainingData(prev => prev.filter(t => t.id !== id));
    setDashboardStats(prev => ({ ...prev, training: Math.max(0, prev.training - 1) }));
    sendDataToSheets('deleteData', { sheetName: 'DataTraining', id: id });
  };

  // HANDLER USER
  const handleSaveUser = (data, isEdit) => {
    if (isEdit) {
      setUserData(prev => prev.map(u => u.id === data.id ? data : u));
      sendDataToSheets('editUser', data);
      showToast("Data Pengguna berhasil diubah!");
    } else {
      const newUser = { ...data, id: generateNewId(userData) };
      setUserData(prev => [...prev, newUser]);
      sendDataToSheets('saveUser', newUser);
      showToast("Data Pengguna berhasil ditambahkan!");
    }
  };
  const handleDeleteUser = (id) => {
    if(id === currentUser?.id) return showToast("Tidak bisa menghapus akun sendiri!");
    setUserData(prev => prev.filter(u => u.id !== id));
    sendDataToSheets('deleteData', { sheetName: 'DataPengguna', id: id });
  };

  // MULTI PREDICTION LOGIC
  const calculateNaiveBayes = () => {
    const totalData = trainingData.length;
    if (totalData === 0) return showToast("Gagal: Dataset training kosong!");

    const countTinggi = trainingData.filter(d => d.hasil === 'Tinggi').length;
    const countSedang = trainingData.filter(d => d.hasil === 'Sedang').length;
    const countRendah = trainingData.filter(d => d.hasil === 'Rendah').length;
    
    const tData = totalData > 0 ? totalData : 1; 
    const prior = { Tinggi: countTinggi / tData, Sedang: countSedang / tData, Rendah: countRendah / tData };
    
    const getCondProb = (fn, fv, tc, tcnt, uvc) => {
      const matchCount = trainingData.filter(d => d[fn] === fv && d.hasil === tc).length;
      return (matchCount + 1) / (tcnt + uvc); // Laplace smoothing
    };

    const uniq = { umur: 3, jk: 2, gejala: 7, lingkungan: 3, rokok: 2, gizi: 3 };
    
    let resultsList = [];
    let detailsList = [];
    let newHistories = [];
    let statsUpdate = { Tinggi: 0, Sedang: 0, Rendah: 0 };
    let baseHistoryId = generateNewId(historyData);

    formDataList.forEach((form, index) => {
      const calcLikelihood = (tc, tcnt) => (
        getCondProb('umur', form.umur, tc, tcnt, uniq.umur) *
        getCondProb('jk', form.jk, tc, tcnt, uniq.jk) *
        getCondProb('gejala', form.gejala, tc, tcnt, uniq.gejala) *
        getCondProb('lingkungan', form.lingkungan, tc, tcnt, uniq.lingkungan) *
        getCondProb('rokok', form.rokok, tc, tcnt, uniq.rokok) *
        getCondProb('gizi', form.gizi, tc, tcnt, uniq.gizi)
      );

      const likelihood = { Tinggi: calcLikelihood('Tinggi', countTinggi), Sedang: calcLikelihood('Sedang', countSedang), Rendah: calcLikelihood('Rendah', countRendah) };
      const posteriorRaw = { Tinggi: prior.Tinggi * likelihood.Tinggi, Sedang: prior.Sedang * likelihood.Sedang, Rendah: prior.Rendah * likelihood.Rendah };
      const totalPosterior = posteriorRaw.Tinggi + posteriorRaw.Sedang + posteriorRaw.Rendah;
      const posterior = { 
        Tinggi: totalPosterior > 0 ? (posteriorRaw.Tinggi / totalPosterior).toFixed(4) : "0.0000", 
        Sedang: totalPosterior > 0 ? (posteriorRaw.Sedang / totalPosterior).toFixed(4) : "0.0000", 
        Rendah: totalPosterior > 0 ? (posteriorRaw.Rendah / totalPosterior).toFixed(4) : "0.0000" 
      };

      let final = 'Rendah';
      if (parseFloat(posterior.Tinggi) >= parseFloat(posterior.Sedang) && parseFloat(posterior.Tinggi) >= parseFloat(posterior.Rendah)) final = 'Tinggi';
      else if (parseFloat(posterior.Sedang) >= parseFloat(posterior.Tinggi) && parseFloat(posterior.Sedang) >= parseFloat(posterior.Rendah)) final = 'Sedang';

      resultsList.push(final);
      detailsList.push({ prior, counts: {Tinggi: countTinggi, Sedang: countSedang, Rendah: countRendah}, likelihood, posterior, totalData: tData, posteriorRaw });

      const newHistoryEntry = {
        id: baseHistoryId + index, 
        tanggal: new Date().toLocaleDateString('id-ID'),
        umur: form.umur, jk: form.jk, gejala: form.gejala, lingkungan: form.lingkungan,
        rokok: form.rokok, gizi: form.gizi, hasil: final, username: currentUser ? currentUser.username : 'tamu'
      };
      
      newHistories.push(newHistoryEntry);
      statsUpdate[final]++;
    });

    setPredictionResult(resultsList);
    setCalcDetails(detailsList);

    setHistoryData(prev => [...newHistories.reverse(), ...prev]);
    setDashboardStats(prev => ({
      ...prev, totalPrediksi: prev.totalPrediksi + formDataList.length,
      kasusTinggi: prev.kasusTinggi + statsUpdate.Tinggi,
      kasusSedang: prev.kasusSedang + statsUpdate.Sedang,
      kasusRendah: prev.kasusRendah + statsUpdate.Rendah
    }));

    newHistories.forEach(entry => sendDataToSheets('savePrediction', entry));
    
    showToast(`Berhasil memproses ${formDataList.length} data prediksi.`);
    navigateTo('hasil');
  };

  const handlePredictNew = () => {
    setFormDataList([{ id: Date.now(), ...defaultFormData }]);
    setPredictionResult([]);
    setCalcDetails([]);
    navigateTo('prediksi');
  };

  if (!isLoggedIn) return <LoginView onLoginSuccess={(u) => {setCurrentUser(u); setIsLoggedIn(true);}} fallbackUsers={fallbackUserData} />;

  return (
    <div className="flex h-screen bg-[#f8fafc] font-sans overflow-hidden text-sm relative">
      {appMessage && (
        <div className="absolute top-4 right-4 z-50 bg-slate-800 text-white px-5 py-3 rounded-xl shadow-2xl animate-in slide-in-from-top-5 text-xs font-bold border border-slate-700">
          {appMessage}
        </div>
      )}

      <aside className={`bg-[#0f172a] text-slate-300 w-64 flex-shrink-0 transition-all duration-300 z-40 fixed lg:relative h-full border-r border-white/5 ${isSidebarOpen ? 'translate-x-0 shadow-2xl' : '-translate-x-full lg:translate-x-0'}`}>
        <div className="p-4 border-b border-white/5 flex items-center gap-3 bg-[#1e293b]/50">
          <div className="bg-blue-600 p-1.5 rounded-lg text-white shadow-md flex-shrink-0"><Icons.MedicalShield className="w-5 h-5" /></div>
          <div className="overflow-hidden text-left">
            <h1 className="text-white font-bold text-xs tracking-tight leading-none uppercase truncate">UPTD PUSKESMAS</h1>
            <p className="text-[9px] text-slate-400 font-semibold tracking-wider mt-1 uppercase">Baula - ISPA NB</p>
          </div>
        </div>
        <nav className="p-3 space-y-1 overflow-y-auto h-[calc(100%-70px)] scrollbar-hide">
          <MenuBtn icon={Icons.Dashboard} label="Dashboard" id="dashboard" curr={currentView} onClick={() => navigateTo('dashboard')} />
          <div className="h-px bg-white/5 my-2 mx-3"></div>
          <MenuBtn icon={Icons.Pasien} label="Data Pasien" id="pasien" curr={currentView} onClick={() => navigateTo('pasien')} />
          
          {currentUser && currentUser.peran === 'Admin' && (
            <MenuBtn icon={Icons.Training} label="Data Training" id="training" curr={currentView} onClick={() => navigateTo('training')} />
          )}
          
          <div className="h-px bg-white/5 my-2 mx-3"></div>
          <MenuBtn icon={Icons.Prediksi} label="Mulai Prediksi" id="prediksi" curr={currentView} onClick={() => navigateTo('prediksi')} />
          <MenuBtn icon={Icons.Perhitungan} label="Perhitungan" id="perhitungan" curr={currentView} onClick={() => navigateTo('perhitungan')} />
          <MenuBtn icon={Icons.Hasil} label="Hasil Analisis" id="hasil" curr={currentView} onClick={() => navigateTo('hasil')} />
          <div className="h-px bg-white/5 my-2 mx-3"></div>
          <MenuBtn icon={Icons.Laporan} label="Laporan Hasil" id="laporan" curr={currentView} onClick={() => navigateTo('laporan')} />
          
          {currentUser && currentUser.peran === 'Admin' && (
            <MenuBtn icon={Icons.Pengguna} label="Pengguna" id="pengguna" curr={currentView} onClick={() => navigateTo('pengguna')} />
          )}

          <button onClick={() => setShowLogoutModal(true)} className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-[11px] font-bold uppercase tracking-wider text-red-400 hover:bg-red-500/10 transition-all mt-6"><Icons.LogOut className="w-4 h-4" /> Logout</button>
        </nav>
      </aside>

      <div className="flex-1 flex flex-col h-full overflow-hidden">
        <header className="bg-white h-14 sm:h-16 flex items-center justify-between px-4 sm:px-6 border-b border-slate-100 z-20 shadow-sm print:hidden">
          <button className="lg:hidden p-2 text-slate-600 bg-slate-50 rounded-md" onClick={() => setIsSidebarOpen(!isSidebarOpen)}>
            <Icons.Menu className="w-5 h-5" />
          </button>
          <div className="hidden sm:flex items-center text-slate-400 text-[10px] font-bold uppercase tracking-wider gap-2">
             <Icons.Dashboard className="w-3.5 h-3.5" /> / <span className="text-slate-700">{currentView}</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="text-right hidden xs:block">
              <p className="text-xs font-bold text-slate-800 leading-none">{currentUser ? currentUser.nama : 'Pengguna'}</p>
              <p className="text-[9px] text-green-500 font-semibold uppercase tracking-wider mt-1">{currentUser ? currentUser.peran : 'Online'}</p>
            </div>
            <button onClick={() => setShowLogoutModal(true)} className="w-8 h-8 sm:w-10 sm:h-10 bg-slate-50 text-slate-500 rounded-full flex items-center justify-center hover:bg-red-50 hover:text-red-600 transition-all border border-slate-100">
              <Icons.UserCircle className="w-5 h-5" />
            </button>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 bg-[#f8fafc] print:p-0 print:bg-white relative">
          {currentView === 'dashboard' && <DashboardView navigateTo={navigateTo} stats={dashboardStats} />}
          {currentView === 'pasien' && <DataPasienView onBack={goBack} data={patientData} onSave={handleSavePatient} onDelete={handleDeletePatient} role={currentUser?.peran} />}
          {currentView === 'training' && <DataTrainingView onBack={goBack} data={trainingData} isLoading={isLoading} onSave={handleSaveTraining} onDelete={handleDeleteTraining} role={currentUser?.peran} />}
          {currentView === 'prediksi' && <InputPrediksiView formDataList={formDataList} setFormDataList={setFormDataList} defaultFormData={defaultFormData} onPredict={calculateNaiveBayes} onBack={goBack} />}
          {currentView === 'hasil' && <HasilPrediksiView predictionResult={predictionResult} calcDetails={calcDetails} formDataList={formDataList} onBack={goBack} onPerhitungan={() => navigateTo('perhitungan')} onPredictNew={handlePredictNew} />}
          {currentView === 'perhitungan' && <PerhitunganView calcDetails={calcDetails} predictionResult={predictionResult} onBack={goBack} />}
          {currentView === 'laporan' && <LaporanView onBack={goBack} historyData={historyData} />}
          {currentView === 'pengguna' && <PenggunaView onBack={goBack} data={userData} onSave={handleSaveUser} onDelete={handleDeleteUser} />}
        </main>
      </div>

      {isSidebarOpen && <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-30 lg:hidden transition-all duration-300" onClick={() => setIsSidebarOpen(false)}></div>}

      {/* Logout Modal */}
      {showLogoutModal && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 print:hidden">
          <div className="bg-white rounded-2xl shadow-xl max-w-sm w-full p-6 text-center animate-in zoom-in-95 duration-200">
            <div className="mx-auto w-14 h-14 bg-red-50 text-red-500 flex items-center justify-center rounded-full mb-4"><Icons.LogOut className="w-6 h-6" /></div>
            <h3 className="text-lg font-bold text-slate-800 mb-1">Sesi Berakhir?</h3>
            <p className="text-slate-500 text-xs mb-6 font-medium">Apakah Anda yakin ingin keluar?</p>
            <div className="flex gap-3">
              <button onClick={() => setShowLogoutModal(false)} className="flex-1 py-2.5 text-slate-500 font-bold text-xs uppercase tracking-wider bg-slate-100 hover:bg-slate-200 rounded-xl transition-all">Batal</button>
              <button onClick={() => {setShowLogoutModal(false); setIsLoggedIn(false); setCurrentUser(null); setHistory(['dashboard']); setCurrentView('dashboard');}} className="flex-1 py-2.5 bg-red-500 hover:bg-red-600 text-white font-bold text-xs uppercase tracking-wider rounded-xl shadow-md transition-all active:scale-95">Ya, Logout</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function AddEditModal({ type, initialData, onClose, onSave }) {
  const isEdit = !!initialData;
  const [formData, setFormData] = useState(
    initialData || (type === 'pasien' 
    ? { nama: '', umur: 'Balita', jk: 'Laki-laki', gejala: 'Batuk, Pilek', lingkungan: 'Lembab', hasil: 'Ringan' }
    : type === 'pengguna'
    ? { nama: '', username: '', password: '', peran: 'Petugas' }
    : { umur: 'Balita', jk: 'Laki-laki', gejala: 'Batuk, Pilek', lingkungan: 'Lembab', rokok: 'Ya', gizi: 'Kurang', hasil: 'Tinggi' })
  );
  const [localError, setLocalError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault(); setLocalError("");
    if(type === 'pasien' && !formData.nama.trim()) return setLocalError("Nama Pasien wajib diisi!");
    if(type === 'pengguna' && (!formData.nama.trim() || !formData.username.trim() || !formData.password.trim())) return setLocalError("Semua field pengguna wajib diisi!");
    onSave(formData, isEdit);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg overflow-hidden animate-in zoom-in-95 duration-200">
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
          <h3 className="font-bold text-slate-800 text-sm">{isEdit ? 'Edit' : 'Tambah'} Data {type === 'pasien' ? 'Pasien' : type === 'training' ? 'Training' : 'Pengguna'}</h3>
          <button onClick={onClose} className="p-1 hover:bg-slate-100 rounded-md text-slate-500 transition"><Icons.Close className="w-5 h-5" /></button>
        </div>
        
        {localError && <div className="mx-6 mt-4 bg-red-50 text-red-500 text-xs p-3 rounded-lg font-medium">{localError}</div>}

        <form onSubmit={handleSubmit} className="p-6 space-y-4 text-left">
          {type === 'pengguna' ? (
            <div className="grid grid-cols-1 gap-4">
              <div className="space-y-1.5"><label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider ml-1">Nama Lengkap</label><input type="text" required value={formData.nama || ''} onChange={e => setFormData({...formData, nama: e.target.value})} className="w-full border border-slate-200 rounded-xl px-3 py-2.5 text-xs font-semibold text-slate-700 outline-none focus:ring-2 focus:ring-blue-500/20 bg-slate-50/50" /></div>
              <div className="space-y-1.5"><label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider ml-1">Username</label><input type="text" required value={formData.username || ''} onChange={e => setFormData({...formData, username: e.target.value})} className="w-full border border-slate-200 rounded-xl px-3 py-2.5 text-xs font-semibold text-slate-700 outline-none focus:ring-2 focus:ring-blue-500/20 bg-slate-50/50" /></div>
              <div className="space-y-1.5"><label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider ml-1">Password</label><input type="text" required value={formData.password || ''} onChange={e => setFormData({...formData, password: e.target.value})} className="w-full border border-slate-200 rounded-xl px-3 py-2.5 text-xs font-semibold text-slate-700 outline-none focus:ring-2 focus:ring-blue-500/20 bg-slate-50/50" /></div>
              <InputField label="Peran" value={formData.peran || 'Petugas'} onChange={e => setFormData({...formData, peran: e.target.value})} options={['Admin','Dokter','Petugas']} />
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {type === 'pasien' && (
                <div className="space-y-1.5 sm:col-span-2"><label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider ml-1">Nama Lengkap</label><input type="text" autoFocus value={formData.nama} onChange={e => setFormData({...formData, nama: e.target.value})} className="w-full border border-slate-200 rounded-xl px-3 py-2.5 text-xs font-semibold text-slate-700 outline-none focus:ring-2 focus:ring-blue-500/20 bg-slate-50/50" /></div>
              )}
              <InputField label="Umur" value={formData.umur} onChange={e => setFormData({...formData, umur: e.target.value})} options={['Balita','Anak-anak','Dewasa']} />
              <InputField label="Jenis Kelamin" value={formData.jk} onChange={e => setFormData({...formData, jk: e.target.value})} options={['Laki-laki','Perempuan']} />
              <InputField label="Gejala" value={formData.gejala} onChange={e => setFormData({...formData, gejala: e.target.value})} options={['Batuk','Pilek','Demam','Batuk, Pilek','Batuk, Demam','Pilek, Demam','Batuk, Pilek, Demam']} />
              <InputField label="Lingkungan" value={formData.lingkungan} onChange={e => setFormData({...formData, lingkungan: e.target.value})} options={['Bersih','Berpolusi','Lembab']} />
              {type === 'training' && (
                <><InputField label="Paparan Rokok" value={formData.rokok} onChange={e => setFormData({...formData, rokok: e.target.value})} options={['Ya','Tidak']} />
                <InputField label="Status Gizi" value={formData.gizi} onChange={e => setFormData({...formData, gizi: e.target.value})} options={['Baik','Kurang','Buruk']} /></>
              )}
              <InputField label={type === 'pasien' ? "Status ISPA" : "Hasil Kelas"} value={formData.hasil} onChange={e => setFormData({...formData, hasil: e.target.value})} options={type === 'pasien' ? ['Ringan','Sedang','Berat'] : ['Tinggi','Sedang','Rendah']} />
            </div>
          )}
          <div className="pt-4 flex gap-3">
            <button type="button" onClick={onClose} className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-600 font-bold py-2.5 rounded-xl text-xs transition">Batal</button>
            <button type="submit" className="flex-[2] bg-blue-600 hover:bg-blue-700 text-white font-bold py-2.5 rounded-xl text-xs shadow-md transition active:scale-95">{isEdit ? 'Update Data' : 'Simpan Data'}</button>
          </div>
        </form>
      </div>
    </div>
  );
}

function ConfirmDeleteModal({ onClose, onConfirm }) {
  return (
    <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl max-w-sm w-full p-6 text-center animate-in zoom-in-95 duration-200">
        <div className="mx-auto w-14 h-14 bg-red-50 text-red-500 flex items-center justify-center rounded-full mb-4"><Icons.AlertTriangle className="w-6 h-6" /></div>
        <h3 className="text-lg font-bold text-slate-800 mb-1">Hapus Data?</h3>
        <p className="text-slate-500 text-xs mb-6 font-medium">Tindakan ini tidak bisa dibatalkan. Data akan dihapus secara permanen dari server.</p>
        <div className="flex gap-3">
          <button onClick={onClose} className="flex-1 py-2.5 text-slate-500 font-bold text-xs uppercase tracking-wider bg-slate-100 hover:bg-slate-200 rounded-xl transition-all">Batal</button>
          <button onClick={() => { onConfirm(); onClose(); }} className="flex-1 py-2.5 bg-red-500 hover:bg-red-600 text-white font-bold text-xs uppercase tracking-wider rounded-xl shadow-md transition-all active:scale-95">Ya, Hapus</button>
        </div>
      </div>
    </div>
  );
}

function TableView({ title, columns, dataKeys, data, onAddClick, onEditClick, onDeleteClick, canEdit }) {
  if (!data || data.length === 0) return (
    <div className="bg-white p-5 sm:p-6 rounded-2xl shadow-sm border border-slate-100 overflow-hidden text-left">
      <div className="flex justify-between items-center mb-5">
        <h2 className="text-base sm:text-lg font-bold text-slate-800">{title}</h2>
        {onAddClick && <button onClick={onAddClick} className="bg-blue-600 text-white px-4 py-2 flex items-center gap-1.5 rounded-lg text-[11px] sm:text-xs font-bold shadow-sm active:scale-95"><Icons.Plus className="w-3.5 h-3.5" /> Baru</button>}
      </div>
      <div className="flex items-center justify-center p-8 border border-dashed border-slate-200 rounded-xl bg-slate-50/50">
        <span className="text-slate-400 font-bold text-[10px] uppercase tracking-wider">Belum Ada Data Tersedia</span>
      </div>
    </div>
  );

  return (
    <div className="bg-white p-5 sm:p-6 rounded-2xl shadow-sm border border-slate-100 overflow-hidden text-left">
      <div className="flex flex-col sm:flex-row justify-between items-center mb-5 gap-3">
        <h2 className="text-base sm:text-lg font-bold text-slate-800 self-start">{title}</h2>
        <div className="flex gap-2 w-full sm:w-auto">
          <input type="text" placeholder="Cari..." className="flex-1 border border-slate-200 rounded-lg px-3 py-2 text-[11px] sm:text-xs outline-none focus:ring-2 focus:ring-blue-500/20" />
          {onAddClick && <button onClick={onAddClick} className="bg-blue-600 text-white px-4 py-2 flex items-center gap-1.5 rounded-lg text-[11px] sm:text-xs font-bold shadow-sm active:scale-95"><Icons.Plus className="w-3.5 h-3.5" /> Baru</button>}
        </div>
      </div>
      <div className="overflow-x-auto rounded-xl border border-slate-100">
        <table className="w-full text-left border-collapse min-w-[500px]">
          <thead className="bg-slate-50 text-slate-500 font-bold uppercase text-[9px] sm:text-[10px] tracking-wider border-b border-slate-200">
            <tr>
              {columns.map((col, i) => <th key={i} className="px-4 py-3">{col}</th>)}
              {canEdit && <th className="px-4 py-3 text-right">Aksi</th>}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {data.map((row, i) => (
              <tr key={i} className="hover:bg-slate-50/50 transition-colors group">
                <td className="px-4 py-3 text-slate-400 font-mono text-[10px] sm:text-xs">{(i+1).toString().padStart(2, '0')}</td>
                {dataKeys.map((key, j) => (
                  <td key={j} className="px-4 py-3 text-slate-700 font-medium text-[11px] sm:text-xs">
                    {['Tinggi', 'Sedang', 'Rendah', 'Ringan', 'Berat'].includes(row[key]) ? (
                      <span className={`inline-block px-2 py-0.5 rounded text-[9px] font-bold uppercase tracking-wider ${['Tinggi', 'Berat'].includes(row[key]) ?'bg-red-50 text-red-600':row[key]==='Sedang'?'bg-yellow-50 text-yellow-600':'bg-green-50 text-green-600'}`}>{row[key]}</span>
                    ) : row[key]}
                  </td>
                ))}
                {canEdit && (
                  <td className="px-4 py-3 text-right">
                    <div className="flex items-center justify-end gap-1.5 opacity-40 group-hover:opacity-100 transition-opacity">
                      <button onClick={() => onEditClick(row)} className="p-1.5 bg-blue-50 text-blue-600 hover:bg-blue-600 hover:text-white rounded-lg transition-colors"><Icons.Edit /></button>
                      <button onClick={() => onDeleteClick(row.id)} className="p-1.5 bg-red-50 text-red-600 hover:bg-red-600 hover:text-white rounded-lg transition-colors"><Icons.Trash /></button>
                    </div>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function DataPasienView({ onBack, data, onSave, onDelete, role }) {
  const [modalState, setModalState] = useState({ isOpen: false, data: null });
  const [deleteId, setDeleteId] = useState(null);
  
  return (
    <div className="animate-in slide-in-from-right-8 duration-300 relative">
      <SmoothBackButton onClick={onBack} label="Kembali" />
      <TableView title="Data Pasien ISPA" columns={['No','Nama','Umur','JK','Gejala','Status']} dataKeys={['nama','umur','jk','gejala','hasil']} data={data} 
        onAddClick={() => setModalState({isOpen: true, data: null})}
        onEditClick={(row) => setModalState({isOpen: true, data: row})}
        onDeleteClick={(id) => setDeleteId(id)}
        canEdit={role === 'Admin' || role === 'Petugas' || role === 'Dokter'}
      />
      {modalState.isOpen && <AddEditModal type="pasien" initialData={modalState.data} onClose={() => setModalState({isOpen: false, data: null})} onSave={onSave} />}
      {deleteId && <ConfirmDeleteModal onClose={() => setDeleteId(null)} onConfirm={() => onDelete(deleteId)} />}
    </div>
  );
}

function DataTrainingView({ onBack, data, isLoading, onSave, onDelete, role }) {
  const [modalState, setModalState] = useState({ isOpen: false, data: null });
  const [deleteId, setDeleteId] = useState(null);

  return (
    <div className="animate-in slide-in-from-right-8 duration-300 relative">
      <SmoothBackButton onClick={onBack} label="Kembali" />
      {isLoading ? <div className="bg-white p-8 rounded-2xl text-center text-slate-400 text-xs font-medium">Loading data...</div> : (
        <TableView title="Dataset Training (Sistem)" columns={['No','Umur','JK','Lingkungan','Gizi','Hasil']} dataKeys={['umur','jk','lingkungan','gizi','hasil']} data={data} 
          onAddClick={role === 'Admin' ? () => setModalState({isOpen: true, data: null}) : null}
          onEditClick={(row) => setModalState({isOpen: true, data: row})}
          onDeleteClick={(id) => setDeleteId(id)}
          canEdit={role === 'Admin'}
        />
      )}
      {modalState.isOpen && <AddEditModal type="training" initialData={modalState.data} onClose={() => setModalState({isOpen: false, data: null})} onSave={onSave} />}
      {deleteId && <ConfirmDeleteModal onClose={() => setDeleteId(null)} onConfirm={() => onDelete(deleteId)} />}
    </div>
  );
}

function PenggunaView({ onBack, data, onSave, onDelete }) {
  const [modalState, setModalState] = useState({ isOpen: false, data: null });
  const [deleteId, setDeleteId] = useState(null);

  return (
    <div className="animate-in slide-in-from-right-8 duration-300">
      <SmoothBackButton onClick={onBack} label="Kembali" />
      <TableView title="Manajemen Pengguna" columns={['No','Nama','Username','Peran']} dataKeys={['nama','username','peran']} data={data} 
        onAddClick={() => setModalState({isOpen: true, data: null})}
        onEditClick={(row) => setModalState({isOpen: true, data: row})}
        onDeleteClick={(id) => setDeleteId(id)}
        canEdit={true}
      />
      {modalState.isOpen && <AddEditModal type="pengguna" initialData={modalState.data} onClose={() => setModalState({isOpen: false, data: null})} onSave={onSave} />}
      {deleteId && <ConfirmDeleteModal onClose={() => setDeleteId(null)} onConfirm={() => onDelete(deleteId)} />}
    </div>
  );
}

function LoginView({ onLoginSuccess, fallbackUsers }) {
  const [username, setUsername] = useState('admin');
  const [password, setPassword] = useState('admin123');
  const [errorMsg, setErrorMsg] = useState('');
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  const handleLoginSubmit = async (e) => {
    e.preventDefault(); setIsLoggingIn(true); setErrorMsg('');
    if (APPS_SCRIPT_URL) {
      try {
        const response = await fetch(`${APPS_SCRIPT_URL}?action=login&username=${encodeURIComponent(username)}&password=${encodeURIComponent(password)}`);
        const data = await response.json();
        if (data.success && data.user) onLoginSuccess({ id: data.user.ID || data.user.id, nama: data.user.Nama || data.user.nama, username: data.user.Username || data.user.username, peran: data.user.Peran || data.user.peran });
        else setErrorMsg(data.message || "Username atau Password salah.");
      } catch (err) { console.warn("API login gagal, mode offline", err); fallbackLogin(); }
    } else fallbackLogin();
    setIsLoggingIn(false);
  };

  const fallbackLogin = () => {
    const validUser = fallbackUsers.find(u => u.username === username);
    if (validUser && (password === '123' || password === 'admin123')) onLoginSuccess(validUser);
    else setErrorMsg("Username atau Password salah. (Mode Offline)");
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-slate-100 p-4 font-sans">
      <div className="bg-white rounded-2xl shadow-lg flex flex-col md:flex-row overflow-hidden max-w-3xl w-full border border-slate-200">
        <div className="bg-[#1e3a8a] text-white p-8 md:w-1/2 flex flex-col items-center justify-center text-center">
          <div className="bg-white p-3 rounded-full mb-4 text-[#1e3a8a] shadow-sm"><Icons.MedicalShield className="w-8 h-8" /></div>
          <h2 className="text-xl font-bold mb-1 tracking-tight uppercase">Puskesmas Baula</h2>
          <div className="w-8 h-1 bg-blue-400 rounded-full my-3"></div>
          <p className="text-blue-100 text-xs leading-relaxed max-w-xs font-medium opacity-90">Sistem Prediksi ISPA Naive Bayes</p>
        </div>
        <div className="p-8 md:w-1/2 flex flex-col justify-center">
          <h2 className="text-xl font-bold text-slate-800 mb-1">Selamat Datang</h2>
          <p className="text-xs text-slate-500 mb-6">Masuk ke panel sistem informasi</p>
          <form onSubmit={handleLoginSubmit} className="space-y-4">
            {errorMsg && <div className="bg-red-50 text-red-500 text-xs p-3 rounded-lg border border-red-100 font-medium">{errorMsg}</div>}
            <div className="relative group text-left">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400"><Icons.UserCircle className="w-4 h-4" /></span>
              <input type="text" placeholder="Username" value={username} onChange={e => setUsername(e.target.value)} required className="w-full border border-slate-200 rounded-xl pl-9 pr-3 py-2.5 outline-none focus:ring-2 focus:ring-blue-500/20 text-xs sm:text-sm text-slate-700" />
            </div>
            <div className="relative group text-left">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400"><svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg></span>
              <input type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} required className="w-full border border-slate-200 rounded-xl pl-9 pr-3 py-2.5 outline-none focus:ring-2 focus:ring-blue-500/20 text-xs sm:text-sm text-slate-700" />
            </div>
            <button type="submit" disabled={isLoggingIn} className={`w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2.5 rounded-xl mt-2 shadow-md transition-all active:scale-95 text-xs sm:text-sm flex justify-center items-center ${isLoggingIn ? 'opacity-70' : ''}`}>
              {isLoggingIn ? 'Memeriksa...' : 'Masuk'}
            </button>
          </form>
          <p className="text-[9px] text-slate-400 mt-8 text-center uppercase tracking-widest font-semibold">© 2026 UPTD Puskesmas Baula</p>
        </div>
      </div>
    </div>
  );
}

function DashboardView({ navigateTo, stats }) {
  const total = stats.totalPrediksi > 0 ? stats.totalPrediksi : 1;
  const pctTinggi = (stats.kasusTinggi / total) * 100;
  const pctSedang = (stats.kasusSedang / total) * 100;
  const pctRendah = (stats.kasusRendah / total) * 100;

  return (
    <div className="space-y-4 sm:space-y-6 animate-in fade-in duration-300 text-left">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-200 pb-3 gap-2">
        <h2 className="text-base sm:text-lg font-bold text-slate-800">Ringkasan Statistik</h2>
        <div className="flex items-center gap-1.5 text-[10px] text-slate-500 bg-white border border-slate-100 px-2.5 py-1 rounded-lg shadow-sm self-start sm:self-auto">
           <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></div>
           Data Terkini
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 text-left">
        <StatCard label="Data Pasien" value={stats.pasien.toString()} sub="Pasien Terdaftar" color="blue" icon={Icons.Pasien} onClick={() => navigateTo('pasien')} />
        <StatCard label="Data Training" value={stats.training.toString()} sub="Dataset Sistem" color="green" icon={Icons.Training} onClick={() => navigateTo('training')} />
        <StatCard label="Total Prediksi" value={stats.totalPrediksi.toString()} sub="Berdasarkan Riwayat" color="yellow" icon={Icons.Prediksi} onClick={() => navigateTo('laporan')} />
        <StatCard label="Kasus Tinggi" value={stats.kasusTinggi.toString()} sub="Perlu Atensi" color="red" icon={Icons.HeartPulse} onClick={() => navigateTo('laporan')} />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6 pt-1">
        <div className="bg-white p-4 sm:p-5 rounded-2xl shadow-sm border border-slate-100 lg:col-span-2 overflow-hidden">
          <h4 className="font-bold text-slate-700 mb-4 flex items-center justify-between text-sm">
            Tren Kasus ISPA
            <Icons.Activity className="text-blue-500 w-4 h-4" />
          </h4>
          <div className="h-48 w-full relative pt-2 flex items-center justify-center border border-dashed border-slate-200 rounded-xl bg-slate-50/50">
            <span className="text-slate-400 font-bold text-[10px] uppercase tracking-wider">Belum Cukup Data Grafik</span>
          </div>
        </div>
        <div className="bg-white p-4 sm:p-5 rounded-2xl shadow-sm border border-slate-100 flex flex-col">
          <h4 className="font-bold text-slate-700 mb-6 text-center uppercase text-[10px] tracking-wider">Peta Distribusi</h4>
          <div className="flex-1 flex flex-col items-center justify-center">
            <div className="relative w-28 h-28 sm:w-32 sm:h-32">
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                <circle cx="18" cy="18" r="16" fill="transparent" stroke="#f1f5f9" strokeWidth="4"></circle>
                {stats.totalPrediksi > 0 && (
                  <React.Fragment>
                    <circle cx="18" cy="18" r="16" fill="transparent" stroke="#ef4444" strokeWidth="4" strokeDasharray={`${pctTinggi} 100`} strokeLinecap="round"></circle>
                    <circle cx="18" cy="18" r="16" fill="transparent" stroke="#f59e0b" strokeWidth="4" strokeDasharray={`${pctSedang} 100`} strokeDashoffset={`-${pctTinggi}`} strokeLinecap="round"></circle>
                    <circle cx="18" cy="18" r="16" fill="transparent" stroke="#10b981" strokeWidth="4" strokeDasharray={`${pctRendah} 100`} strokeDashoffset={`-${pctTinggi + pctSedang}`} strokeLinecap="round"></circle>
                  </React.Fragment>
                )}
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-xl sm:text-2xl font-black text-slate-800 leading-none">{stats.totalPrediksi}</span>
                <span className="text-[8px] text-slate-400 font-bold uppercase mt-0.5">Selesai</span>
              </div>
            </div>
            <div className="mt-6 w-full space-y-2.5 px-1">
              <LegendItem color="bg-red-500" label="Tinggi" val={stats.kasusTinggi.toString()} />
              <LegendItem color="bg-yellow-500" label="Sedang" val={stats.kasusSedang.toString()} />
              <LegendItem color="bg-green-500" label="Rendah" val={stats.kasusRendah.toString()} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// MENDUKUNG MULTI PREDIKSI
function InputPrediksiView({ formDataList, setFormDataList, defaultFormData, onPredict, onBack }) {
  const handleAddForm = () => {
    setFormDataList([...formDataList, { id: Date.now(), ...defaultFormData }]);
  };

  const handleRemoveForm = (idToRemove) => {
    setFormDataList(formDataList.filter(f => f.id !== idToRemove));
  };

  const handleUpdateForm = (id, field, value) => {
    setFormDataList(formDataList.map(f => f.id === id ? { ...f, [field]: value } : f));
  };

  return (
    <div className="animate-in slide-in-from-right-8 duration-300">
      <SmoothBackButton onClick={onBack} label="Kembali" />
      <div className="space-y-6">
        {formDataList.map((formData, index) => (
          <div key={formData.id} className="bg-white p-5 sm:p-6 rounded-2xl shadow-sm border border-slate-100 max-w-4xl relative animate-in fade-in zoom-in-95 duration-200">
            {formDataList.length > 1 && (
              <button onClick={() => handleRemoveForm(formData.id)} className="absolute top-5 right-5 p-2 text-red-400 hover:bg-red-50 hover:text-red-600 rounded-lg transition-colors">
                <Icons.Trash className="w-4 h-4" />
              </button>
            )}
            <h2 className="text-base sm:text-lg font-bold text-slate-800 mb-5 border-b border-slate-100 pb-3 flex items-center gap-2.5">
              <Icons.Prediksi className="text-blue-600 w-5 h-5 flex-shrink-0" />
              Form Prediksi Pasien {index + 1}
            </h2>
            <div className="flex flex-col md:flex-row gap-6 lg:gap-8">
              <div className="flex-1 space-y-4 text-left">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <InputField label="Umur" value={formData.umur} onChange={e => handleUpdateForm(formData.id, 'umur', e.target.value)} options={['Balita','Anak-anak','Dewasa']} />
                  <InputField label="Jenis Kelamin" value={formData.jk} onChange={e => handleUpdateForm(formData.id, 'jk', e.target.value)} options={['Laki-laki','Perempuan']} />
                  <InputField label="Gejala" value={formData.gejala} onChange={e => handleUpdateForm(formData.id, 'gejala', e.target.value)} options={['Batuk','Pilek','Demam','Batuk, Pilek','Batuk, Demam','Pilek, Demam','Batuk, Pilek, Demam']} />
                  <InputField label="Lingkungan" value={formData.lingkungan} onChange={e => handleUpdateForm(formData.id, 'lingkungan', e.target.value)} options={['Bersih','Berpolusi','Lembab']} />
                  <InputField label="Paparan Rokok" value={formData.rokok} onChange={e => handleUpdateForm(formData.id, 'rokok', e.target.value)} options={['Ya','Tidak']} />
                  <InputField label="Status Gizi" value={formData.gizi} onChange={e => handleUpdateForm(formData.id, 'gizi', e.target.value)} options={['Baik','Kurang','Buruk']} />
                </div>
              </div>
              <div className="hidden md:flex items-center justify-center w-48 bg-blue-50/50 rounded-2xl border border-blue-100/50 border-dashed">
                <Icons.LungsBig className="w-20 h-20 text-blue-400 opacity-60" />
              </div>
            </div>
          </div>
        ))}

        <div className="max-w-4xl flex flex-col sm:flex-row gap-3 pt-2">
          <button onClick={handleAddForm} className="order-2 sm:order-1 flex-1 bg-slate-100 hover:bg-slate-200 text-slate-600 font-bold py-3 rounded-xl transition active:scale-95 text-xs flex items-center justify-center gap-2">
            <Icons.Plus className="w-4 h-4" /> Tambah Data Prediksi
          </button>
          <button onClick={onPredict} className="order-1 sm:order-2 flex-[2] bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-xl shadow-md transition active:scale-95 flex items-center justify-center gap-2 text-xs uppercase tracking-wider">
            Proses {formDataList.length > 1 ? `Semua (${formDataList.length}) Prediksi` : 'Prediksi'}
          </button>
        </div>
      </div>
    </div>
  );
}

function HasilPrediksiView({ predictionResult, calcDetails, formDataList, onBack, onPerhitungan, onPredictNew }) {
  if (!predictionResult || predictionResult.length === 0) return (
    <div className="animate-in slide-in-from-right-8 duration-300">
      <SmoothBackButton onClick={onBack} label="Kembali" />
      <div className="bg-white p-8 rounded-2xl text-center border border-slate-100 flex flex-col items-center">
        <div className="w-12 h-12 bg-slate-50 rounded-full flex items-center justify-center mb-4 text-slate-300"><Icons.Hasil className="w-6 h-6" /></div>
        <h3 className="text-slate-800 font-bold text-base mb-1">Belum Ada Data</h3><p className="text-slate-500 text-xs">Lakukan penginputan data di menu Prediksi.</p>
      </div>
    </div>
  );

  return (
    <div className="animate-in slide-in-from-right-8 duration-300">
      <SmoothBackButton onClick={onBack} label="Kembali" />
      <div className="space-y-6">
        {predictionResult.map((res, idx) => {
          const formData = formDataList[idx] || {};
          const calc = calcDetails[idx] || {};
          return (
            <div key={idx} className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
              <div className="bg-slate-50/80 px-6 py-4 border-b border-slate-100 flex items-center justify-between">
                <h2 className="text-sm font-bold text-slate-700">Hasil Analisis Naive Bayes {predictionResult.length > 1 ? `- Pasien ${idx + 1}` : ''}</h2>
                <Icons.Hasil className="text-slate-400 w-4 h-4" />
              </div>
              <div className="p-6 flex flex-col md:flex-row gap-8">
                <div className="flex-1 bg-slate-50 p-5 rounded-xl border border-slate-100 space-y-4 order-2 md:order-1 text-left">
                  <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-wider border-b border-slate-200 pb-2">Data Pasien</h4>
                  <div className="grid grid-cols-2 gap-y-2.5 text-xs font-medium">
                    <span className="text-slate-500">Umur</span><span className="text-slate-800 text-right">{formData.umur}</span>
                    <span className="text-slate-500">JK</span><span className="text-slate-800 text-right">{formData.jk}</span>
                    <span className="text-slate-500">Gejala</span><span className="text-slate-800 text-right truncate">{formData.gejala}</span>
                    <span className="text-slate-500">Lingkungan</span><span className="text-slate-800 text-right">{formData.lingkungan}</span>
                    <span className="text-slate-500">Rokok</span><span className="text-slate-800 text-right">{formData.rokok}</span>
                    <span className="text-slate-500">Gizi</span><span className="text-slate-800 text-right">{formData.gizi}</span>
                  </div>
                </div>
                <div className="flex-1 flex flex-col justify-center text-center md:text-left order-1 md:order-2">
                  <span className="text-[10px] font-bold text-blue-500 uppercase tracking-wider mb-1 block">Probabilitas Terbesar</span>
                  <h1 className={`text-3xl sm:text-4xl font-black mb-5 leading-none ${res === 'Tinggi' ? 'text-red-600' : res === 'Sedang' ? 'text-yellow-500' : 'text-green-600'}`}>{res}</h1>
                  <div className="bg-slate-50 p-4 rounded-xl space-y-3 border border-slate-100">
                    <ProbBar label="Tinggi" val={calc.posterior?.Tinggi || 0} color="bg-red-500" />
                    <ProbBar label="Sedang" val={calc.posterior?.Sedang || 0} color="bg-yellow-500" />
                    <ProbBar label="Rendah" val={calc.posterior?.Rendah || 0} color="bg-green-500" />
                  </div>
                </div>
              </div>
            </div>
          );
        })}

        <div className="flex flex-col sm:flex-row gap-3 pt-2">
          <button onClick={onPerhitungan} className="flex-1 bg-[#0f172a] hover:bg-slate-900 text-white font-bold py-3 rounded-xl transition active:scale-[0.98] flex items-center justify-center gap-2 text-xs shadow-md">
            <Icons.Perhitungan className="w-4 h-4" /> Rumus Perhitungan
          </button>
          <button onClick={onPredictNew} className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-xl transition active:scale-[0.98] flex items-center justify-center gap-2 text-xs shadow-md">
            <Icons.Plus className="w-4 h-4" /> Prediksi Baru
          </button>
        </div>
      </div>
    </div>
  );
}

function PerhitunganView({ calcDetails, predictionResult, onBack }) {
  const [selectedIdx, setSelectedIdx] = useState(0);

  if (!calcDetails || calcDetails.length === 0) return (
    <div className="animate-in slide-in-from-right-8 duration-300">
      <SmoothBackButton onClick={onBack} label="Kembali" />
      <div className="bg-white p-8 rounded-2xl text-center border border-slate-100 flex flex-col items-center">
        <div className="w-12 h-12 bg-slate-50 rounded-full flex items-center justify-center mb-4 text-slate-300"><Icons.Perhitungan className="w-6 h-6" /></div>
        <h3 className="text-slate-800 font-bold text-base mb-1">Belum Ada Data</h3>
        <p className="text-slate-500 text-xs">Lakukan prediksi terlebih dahulu.</p>
      </div>
    </div>
  );

  const currentCalc = calcDetails[selectedIdx] || {};
  const currentRes = predictionResult[selectedIdx] || '';

  return (
    <div className="animate-in slide-in-from-right-8 duration-300">
      <SmoothBackButton onClick={onBack} label="Kembali" />
      
      {calcDetails.length > 1 && (
        <div className="flex flex-wrap gap-2 mb-6">
          {calcDetails.map((_, idx) => (
            <button 
              key={idx} 
              onClick={() => setSelectedIdx(idx)}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${selectedIdx === idx ? 'bg-blue-600 text-white shadow-md' : 'bg-white text-slate-500 hover:bg-slate-50 border border-slate-200'}`}
            >
              Pasien {idx + 1}
            </button>
          ))}
        </div>
      )}

      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 space-y-6">
        <div className="text-left">
          <h4 className="font-bold text-blue-600 text-[10px] uppercase tracking-wider mb-4 flex items-center gap-1.5">
            <div className="w-5 h-5 rounded-md bg-blue-100 flex items-center justify-center text-[9px] text-blue-600">1</div>
            Prior Probability - P(Ci)
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <CalcCard label="P(Tinggi)" formula={`${currentCalc.counts?.Tinggi}/${currentCalc.totalData}`} val={currentCalc.prior?.Tinggi.toFixed(4)} />
            <CalcCard label="P(Sedang)" formula={`${currentCalc.counts?.Sedang}/${currentCalc.totalData}`} val={currentCalc.prior?.Sedang.toFixed(4)} />
            <CalcCard label="P(Rendah)" formula={`${currentCalc.counts?.Rendah}/${currentCalc.totalData}`} val={currentCalc.prior?.Rendah.toFixed(4)} />
          </div>
        </div>
        <div className="text-left">
          <h4 className="font-bold text-blue-600 text-[10px] uppercase tracking-wider mb-4 flex items-center gap-1.5">
            <div className="w-5 h-5 rounded-md bg-blue-100 flex items-center justify-center text-[9px] text-blue-600">2</div>
            Perhitungan Rinci Algoritma
          </h4>
          <div className="bg-[#0f172a] p-5 rounded-xl font-mono text-[10px] sm:text-xs leading-relaxed text-slate-300 shadow-md overflow-x-auto">
             <div className="space-y-2.5 min-w-[250px]">
               <p className="text-blue-400 font-bold mb-1.5">// 1: Likelihood -{'>'} P(X|Ci)</p>
               <div className="flex justify-between border-b border-white/5 pb-1.5"><span className="text-red-400">Likelihood Tinggi</span><span className="font-semibold text-white">{currentCalc.likelihood?.Tinggi.toExponential(4)}</span></div>
               <div className="flex justify-between border-b border-white/5 pb-1.5"><span className="text-yellow-400">Likelihood Sedang</span><span className="font-semibold text-white">{currentCalc.likelihood?.Sedang.toExponential(4)}</span></div>
               <div className="flex justify-between border-b border-white/5 pb-1.5"><span className="text-green-400">Likelihood Rendah</span><span className="font-semibold text-white">{currentCalc.likelihood?.Rendah.toExponential(4)}</span></div>
               <p className="text-blue-400 font-bold mt-4 mb-1.5">// 2: Posterior -{'>'} Prior * Likelihood</p>
               <div className="flex justify-between border-b border-white/5 pb-1.5"><span className="text-red-400">Post. Tinggi</span><span className="font-semibold text-white">{currentCalc.posteriorRaw?.Tinggi.toExponential(4)}</span></div>
               <div className="flex justify-between border-b border-white/5 pb-1.5"><span className="text-yellow-400">Post. Sedang</span><span className="font-semibold text-white">{currentCalc.posteriorRaw?.Sedang.toExponential(4)}</span></div>
               <div className="flex justify-between border-b border-white/5 pb-1.5"><span className="text-green-400">Post. Rendah</span><span className="font-semibold text-white">{currentCalc.posteriorRaw?.Rendah.toExponential(4)}</span></div>
               <p className="text-blue-400 font-bold mt-4 mb-1.5">// 3: Normalisasi P(Ci|X)</p>
               <div className="flex justify-between border-b border-white/5 pb-1.5"><span className="text-red-400">P(Tinggi|X)</span><span className="font-semibold text-white">{currentCalc.posterior?.Tinggi}</span></div>
               <div className="flex justify-between border-b border-white/5 pb-1.5"><span className="text-yellow-400">P(Sedang|X)</span><span className="font-semibold text-white">{currentCalc.posterior?.Sedang}</span></div>
               <div className="flex justify-between border-b border-white/5 pb-1.5"><span className="text-green-400">P(Rendah|X)</span><span className="font-semibold text-white">{currentCalc.posterior?.Rendah}</span></div>
             </div>
             <div className="mt-6 bg-blue-500/10 border border-blue-500/20 p-3 rounded-lg text-left">
               <p className="text-blue-400 font-bold tracking-wider text-[9px] uppercase mb-0.5">Kesimpulan Akhir:</p>
               <p className="text-lg font-black text-white uppercase">{currentRes}</p>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function CalcCard({ label, formula, val }) {
  return (
    <div className="bg-slate-50 p-4 sm:p-5 rounded-xl border border-slate-100 shadow-sm transition-transform hover:scale-[1.02] overflow-hidden text-left">
      <p className="text-[9px] font-bold text-slate-400 uppercase tracking-wider mb-2 border-b border-slate-200 pb-1.5 truncate">{label}</p>
      <p className="text-[10px] sm:text-xs font-mono mb-1.5 text-slate-500 font-medium truncate">{formula}</p>
      <p className="text-base sm:text-lg font-black text-blue-600 leading-none">{val}</p>
    </div>
  );
}

function LaporanView({ onBack, historyData }) {
  return (
    <div className="animate-in slide-in-from-right-8 duration-300 print:m-0 print:p-0">
      <div className="print:hidden"><SmoothBackButton onClick={onBack} label="Kembali" /></div>
      {(!historyData || historyData.length === 0) ? (
        <div className="bg-white p-8 rounded-2xl text-center border border-slate-100 flex flex-col items-center shadow-sm"><div className="w-12 h-12 bg-slate-50 rounded-full flex items-center justify-center mb-4 text-slate-300"><Icons.Laporan className="w-6 h-6" /></div><h3 className="text-slate-800 font-bold text-base mb-1">Riwayat Prediksi Kosong</h3><p className="text-slate-500 text-xs">Belum ada data prediksi yang dicetak untuk laporan.</p></div>
      ) : (
        <div className="bg-white p-5 sm:p-6 rounded-2xl shadow-sm border border-slate-100 overflow-hidden text-left print:border-none print:shadow-none">
          <div className="flex flex-col sm:flex-row justify-between items-center mb-5 gap-3">
            <div><h2 className="text-base sm:text-lg font-bold text-slate-800 self-start">Laporan Riwayat Prediksi</h2><p className="text-[10px] text-slate-400 font-medium">UPTD Puskesmas Baula</p></div>
            <button onClick={() => window.print()} className="bg-slate-800 text-white px-4 py-2 flex items-center gap-1.5 rounded-lg text-[11px] sm:text-xs font-bold shadow-sm active:scale-95 transition-all print:hidden hover:bg-slate-900"><Icons.Laporan className="w-3.5 h-3.5" /> Cetak Laporan PDF</button>
          </div>
          <div className="overflow-x-auto rounded-xl border border-slate-100 print:overflow-visible print:border-none">
            <table className="w-full text-left border-collapse min-w-[500px] print:w-full">
              <thead className="bg-slate-50 text-slate-500 font-bold uppercase text-[9px] sm:text-[10px] tracking-wider border-b border-slate-200 print:bg-white print:text-black">
                <tr><th className="px-4 py-3 print:border-b print:border-slate-800">No</th><th className="px-4 py-3 print:border-b print:border-slate-800">Tanggal</th><th className="px-4 py-3 print:border-b print:border-slate-800">Umur</th><th className="px-4 py-3 print:border-b print:border-slate-800">JK</th><th className="px-4 py-3 print:border-b print:border-slate-800">Gejala</th><th className="px-4 py-3 print:border-b print:border-slate-800">Hasil Prediksi</th></tr>
              </thead>
              <tbody className="divide-y divide-slate-50 print:divide-slate-200">
                {historyData.map((row, i) => (
                  <tr key={i} className="hover:bg-slate-50/50 transition-colors print:hover:bg-white">
                    <td className="px-4 py-3 text-slate-400 font-mono text-[10px] sm:text-xs print:text-black">{(i+1).toString().padStart(2, '0')}</td><td className="px-4 py-3 text-slate-600 font-medium text-[10px] sm:text-xs print:text-black">{row.tanggal}</td><td className="px-4 py-3 text-slate-700 font-medium text-[11px] sm:text-xs print:text-black">{row.umur}</td><td className="px-4 py-3 text-slate-700 font-medium text-[11px] sm:text-xs print:text-black">{row.jk}</td><td className="px-4 py-3 text-slate-700 font-medium text-[11px] sm:text-xs truncate max-w-[150px] print:max-w-none print:whitespace-normal print:text-black">{row.gejala}</td>
                    <td className="px-4 py-3 text-slate-700 font-medium text-[11px] sm:text-xs print:text-black"><span className={`inline-block px-2 py-0.5 rounded text-[9px] font-bold uppercase tracking-wider print:border print:border-slate-800 print:text-black print:bg-transparent ${row.hasil==='Tinggi'?'bg-red-50 text-red-600':row.hasil==='Sedang'?'bg-yellow-50 text-yellow-600':'bg-green-50 text-green-600'}`}>{row.hasil}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

function MenuBtn({ icon: Icon, label, id, curr, onClick }) {
  const isActive = curr === id;
  return (
    <button onClick={onClick} className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-[11px] font-bold uppercase tracking-wider transition-all duration-200 relative group ${isActive ? 'bg-blue-600 text-white shadow-md shadow-blue-600/20' : 'text-slate-400 hover:text-white hover:bg-white/5'}`}>
      <Icon className={`w-4 h-4 transition-transform duration-200 ${isActive ? 'scale-110' : 'group-hover:scale-110'}`} /><span className="flex-1 text-left truncate">{label}</span>
    </button>
  );
}

function SmoothBackButton({ onClick, label }) {
  return (
    <button onClick={onClick} className="group mb-4 sm:mb-6 inline-flex items-center px-3 py-2 bg-white rounded-lg border border-slate-200 shadow-sm text-[10px] font-bold uppercase tracking-wider text-slate-500 hover:text-blue-600 hover:border-blue-300 transition-all active:scale-95">
      <span className="transform transition-transform duration-200 group-hover:-translate-x-1 mr-2"><Icons.ArrowLeft className="w-3.5 h-3.5 text-blue-500" /></span><span className="truncate">{label}</span>
    </button>
  );
}

function StatCard({ label, value, sub, color, icon: Icon, onClick }) {
  const colors = { blue: 'border-blue-500 text-blue-600 bg-blue-50/50 group-hover:bg-blue-100', green: 'border-green-500 text-green-600 bg-green-50/50 group-hover:bg-green-100', yellow: 'border-yellow-500 text-yellow-600 bg-yellow-50/50 group-hover:bg-yellow-100', red: 'border-red-500 text-red-600 bg-red-50/50 group-hover:bg-red-100' };
  return (
    <div onClick={onClick} className="bg-white p-4 sm:p-5 rounded-2xl shadow-sm border border-slate-100 flex justify-between items-center transition-all duration-300 hover:shadow-md hover:-translate-y-1 cursor-pointer group active:scale-95 text-left">
      <div className="overflow-hidden"><p className="text-[9px] sm:text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1 group-hover:text-slate-600 transition-colors truncate">{label}</p><h3 className="text-xl sm:text-2xl font-black text-slate-800 tracking-tight leading-none">{value}</h3><p className="text-[9px] text-slate-400 mt-1.5 font-medium truncate opacity-90">{sub}</p></div>
      <div className={`p-3 rounded-xl transition-all duration-300 shadow-sm flex-shrink-0 ${colors[color]}`}><Icon className="w-5 h-5 sm:w-6 sm:h-6 transform group-hover:scale-110 transition-transform duration-300" /></div>
    </div>
  );
}

function InputField({ label, value, onChange, options }) {
  return (
    <div className="space-y-1.5 font-sans">
      <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider ml-1">{label}</label>
      <div className="relative">
        <select value={value} onChange={onChange} className="w-full border border-slate-200 rounded-xl pl-3 pr-8 py-2.5 text-xs font-semibold text-slate-700 outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all bg-slate-50/50 cursor-pointer appearance-none text-left">{options.map(opt => <option key={opt} value={opt}>{opt}</option>)}</select>
        <div className="absolute inset-y-0 right-0 flex items-center px-3 pointer-events-none text-slate-400"><svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg></div>
      </div>
    </div>
  );
}

function ProbBar({ label, val, color }) {
  const percentage = (parseFloat(val) * 100).toFixed(1);
  return (
    <div className="group text-left">
      <div className="flex justify-between text-[10px] font-bold uppercase tracking-wider mb-1.5"><span className="text-slate-500 group-hover:text-slate-700 transition-colors">{label}</span><span className="text-slate-800 font-mono font-semibold">{percentage}%</span></div>
      <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden shadow-inner p-[1px]"><div className={`h-full ${color} rounded-full transition-all duration-700 shadow-sm`} style={{ width: `${percentage}%` }}></div></div>
    </div>
  );
}

function LegendItem({ color, label, val }) {
  return (
    <div className="flex items-center justify-between text-[10px] sm:text-xs font-semibold py-0.5 group cursor-default truncate">
      <div className="flex items-center gap-2 truncate"><div className={`w-2.5 h-2.5 ${color} rounded-sm shadow-sm group-hover:scale-110 transition-transform flex-shrink-0`}></div><span className="text-slate-500 group-hover:text-slate-800 transition-colors truncate">{label}</span></div><span className="text-slate-800 font-mono ml-2">{val}</span>
    </div>
  );
}
