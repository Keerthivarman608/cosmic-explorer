(function(){
  const API_KEY = window.NASA_API_KEY || "DEMO_KEY";
  const baseUrl = "https://api.nasa.gov/planetary/apod";

  const datePicker = document.getElementById('datePicker');
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  const themeToggle = document.getElementById('themeToggle');

  const imgEl = document.getElementById('apodImage');
  const videoEl = document.getElementById('apodVideo');
  const titleEl = document.getElementById('apodTitle');
  const dateEl = document.getElementById('apodDate');
  const copyrightEl = document.getElementById('apodCopyright');
  const explEl = document.getElementById('apodExplanation');
  const downloadBtn = document.getElementById('downloadBtn');
  const hdBtn = document.getElementById('hdBtn');
  const errorBox = document.getElementById('errorBox');
  const loader = document.getElementById('loader');

  // Theme init
  const savedTheme = localStorage.getItem('theme') || 'dark';
  document.body.classList.toggle('light', savedTheme === 'light');

  themeToggle.addEventListener('click', () => {
    const isLight = document.body.classList.toggle('light');
    localStorage.setItem('theme', isLight ? 'light' : 'dark');
  });

  // Helpers
  const toISO = (d)=> d.toISOString().slice(0,10);
  const addDays = (iso, delta)=> {
    const d = new Date(iso + "T00:00:00");
    d.setDate(d.getDate()+delta);
    return toISO(d);
  };
  const clampToToday = (iso)=> {
    const today = toISO(new Date());
    return iso > today ? today : iso;
  };

  async function fetchAPOD(date){
    const url = new URL(baseUrl);
    url.searchParams.set("api_key", API_KEY);
    url.searchParams.set("date", date);
    try{
      setLoading(true);
      const res = await fetch(url.toString());
      if(!res.ok){
        const txt = await res.text();
        throw new Error(`HTTP ${res.status}: ${txt}`);
      }
      const data = await res.json();
      render(data);
      hideError();
    }catch(err){
      showError(err.message || "Failed to load APOD.");
    }finally{
      setLoading(false);
    }
  }

  function setLoading(isLoading){
    loader.hidden = !isLoading;
    imgEl.hidden = true;
    videoEl.hidden = true;
    downloadBtn.hidden = true;
    hdBtn.hidden = true;
  }

  function render(data){
    titleEl.textContent = data.title || "Astronomy Picture of the Day";
    dateEl.textContent = data.date || "";
    copyrightEl.textContent = data.copyright ? `© ${data.copyright}` : "© NASA";
    explEl.textContent = data.explanation || "";

    if(data.media_type === "image"){
      imgEl.src = data.url;
      imgEl.alt = data.title || "APOD";
      imgEl.hidden = false;
      videoEl.hidden = true;

      // Download and HD buttons
      downloadBtn.href = data.url;
      downloadBtn.hidden = false;
      if(data.hdurl){
        hdBtn.href = data.hdurl;
        hdBtn.hidden = false;
      }else{
        hdBtn.hidden = true;
      }
    }else if(data.media_type === "video"){
      videoEl.src = data.url;
      videoEl.hidden = false;
      imgEl.hidden = true;
      downloadBtn.hidden = true; // can't download videos directly
      if(data.hdurl){
        hdBtn.href = data.hdurl;
        hdBtn.hidden = false;
      }else{
        hdBtn.hidden = true;
      }
    }else{
      showError("Unsupported media type");
    }
  }

  function showError(msg){
    errorBox.textContent = msg;
    errorBox.hidden = false;
  }
  function hideError(){
    errorBox.hidden = true;
    errorBox.textContent = "";
  }

  // Navigation
  function go(delta){
    const newDate = clampToToday(addDays(datePicker.value, delta));
    datePicker.value = newDate;
    updateUrlDate(newDate);
    fetchAPOD(newDate);
  }

  prevBtn.addEventListener('click', ()=> go(-1));
  nextBtn.addEventListener('click', ()=> go(1));
  datePicker.addEventListener('change', ()=> {
    const val = clampToToday(datePicker.value);
    datePicker.value = val;
    updateUrlDate(val);
    fetchAPOD(val);
  });

  // URL sync
  function getDateFromURL(){
    const u = new URL(window.location.href);
    return u.searchParams.get('date');
  }
  function updateUrlDate(date){
    const u = new URL(window.location.href);
    u.searchParams.set('date', date);
    history.replaceState(null, "", u.toString());
  }

  // Init
  const today = toISO(new Date());
  const startDate = clampToToday(getDateFromURL() || today);
  datePicker.max = today;
  datePicker.value = startDate;
  fetchAPOD(startDate);
})();