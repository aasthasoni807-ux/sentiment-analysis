/* ==========================================================================
   AuraSentiment - Core Sentiment Analysis Engine & UI Controller
   ========================================================================== */

// Sentiment Lexicon Dictionary (AFINN-111 adaptation with extra words)
const LEXICON = {
  // --- POSITIVE WORDS ---
  "love": 3, "loves": 3, "loved": 3, "loving": 3, "lovely": 3,
  "like": 2, "likes": 2, "liked": 2, "liking": 2,
  "good": 2, "better": 3, "best": 4, "great": 3, "greater": 3, "greatest": 4,
  "happy": 3, "happier": 4, "happiest": 5, "happiness": 4, "happily": 3,
  "joy": 4, "joyful": 4, "joyfully": 4, "enjoy": 2, "enjoyed": 2, "enjoying": 2, "enjoys": 2,
  "glad": 3, "pleased": 3, "pleasant": 3, "pleasantly": 3, "pleasure": 3,
  "amazing": 4, "amazed": 3, "amaze": 2, "amazingly": 4,
  "awesome": 4, "awesomeness": 4, "wonderful": 4, "wonderfully": 4,
  "excellent": 4, "excellently": 4, "excel": 2, "excelled": 3,
  "fantastic": 4, "fantastically": 4, "fabulous": 4, "fabulously": 4,
  "terrific": 4, "terrifically": 4, "glorious": 4, "glory": 3,
  "perfect": 5, "perfected": 4, "perfectly": 5, "perfection": 4,
  "brilliant": 4, "brilliantly": 4, "genius": 4, "smart": 2, "clever": 2,
  "thrilled": 4, "thrill": 3, "thrilling": 4, "excited": 3, "excitement": 3, "exciting": 3,
  "ecstatic": 5, "ecstasy": 5, "elated": 4, "jubilant": 5,
  "beautiful": 3, "beautifully": 3, "pretty": 2, "handsome": 3, "gorgeous": 4,
  "clean": 2, "neat": 2, "fresh": 2, "pure": 2, "safe": 2, "safely": 2, "safety": 2,
  "friendly": 2, "kind": 2, "kindness": 3, "helpful": 2, "helpfully": 2, "helping": 2,
  "support": 2, "supportive": 2, "supported": 2, "supporting": 2,
  "recommend": 2, "recommended": 2, "recommends": 2, "worth": 2, "worthy": 2,
  "winner": 3, "win": 4, "winning": 4, "wins": 3, "victory": 3, "victorious": 4,
  "success": 3, "successful": 3, "successfully": 3, "succeed": 3, "succeeded": 3,
  "satisfy": 2, "satisfied": 2, "satisfies": 2, "satisfying": 3, "satisfaction": 3,
  "agree": 1, "agreed": 1, "agreement": 2, "agrees": 1, "ok": 1, "okay": 1,
  "fine": 1, "cool": 2, "sweet": 2, "nice": 2, "nicely": 2, "solid": 2,
  "definitely": 1, "absolutely": 1, "completely": 1, "highly": 1, "really": 1,
  "easy": 2, "easily": 2, "smooth": 2, "smoothly": 2, "fast": 2, "quick": 2, "quickly": 2,
  "appreciate": 2, "appreciated": 2, "appreciation": 3, "appreciative": 2,
  "proud": 2, "proudly": 3, "honor": 2, "honored": 3, "outstanding": 5, "superb": 4,
  "honest": 2, "honestly": 2, "trust": 2, "trusted": 3, "trustworthy": 3, "loyal": 3,
  "gift": 2, "gifted": 3, "share": 1, "generous": 3, "smartly": 2,

  // --- NEGATIVE WORDS ---
  "hate": -3, "hates": -3, "hated": -3, "hating": -3, "hatred": -3,
  "bad": -2, "badly": -2, "worse": -3, "worst": -4,
  "terrible": -3, "terribly": -3, "awful": -3, "awfully": -3,
  "horrible": -4, "horribly": -4, "dreadful": -3, "dreadfully": -3,
  "sad": -2, "sadder": -3, "saddest": -4, "sadly": -2, "sadness": -3,
  "angry": -3, "angrily": -3, "anger": -3, "mad": -2, "furious": -4, "furiously": -4,
  "disappointed": -2, "disappoint": -2, "disappoints": -2, "disappointment": -3,
  "frustrated": -3, "frustrating": -3, "frustration": -3, "annoyed": -2, "annoying": -2,
  "bore": -1, "bored": -2, "boring": -2, "boredom": -2,
  "waste": -2, "wasted": -2, "wasteful": -2, "useless": -3, "uselessly": -3,
  "crap": -3, "garbage": -3, "trash": -3, "rubbish": -2, "junk": -2,
  "broken": -2, "faulty": -2, "defect": -2, "defective": -3, "damage": -2, "damaged": -2,
  "fail": -2, "failed": -2, "failing": -2, "fails": -2, "failure": -3, "failures": -3,
  "crash": -2, "crashed": -3, "crashing": -2, "crashes": -2,
  "slow": -2, "slowly": -1, "sluggish": -2, "delay": -1, "delayed": -2,
  "ruin": -2, "ruined": -3, "destroy": -3, "destroyed": -3, "destruction": -3,
  "pain": -2, "painful": -2, "hurt": -2, "hurts": -2, "hurting": -2,
  "suffering": -3, "suffer": -2, "suffered": -2, "suffers": -2,
  "disaster": -4, "disastrous": -4, "catastrophe": -4, "tragedy": -3, "tragic": -3,
  "poor": -2, "poorly": -2, "cheap": -1, "expensive": -1,
  "expensive": -1, "annoy": -2, "annoys": -2, "aggravate": -2, "irritate": -2, "irritated": -2,
  "ugly": -3, "dirty": -2, "filthy": -3, "stinky": -2, "smelly": -2,
  "scared": -2, "scary": -2, "frightened": -2, "afraid": -2, "fear": -2,
  "difficult": -1, "difficulty": -2, "hard": -1, "annoyance": -2,
  "wrong": -2, "error": -2, "mistake": -2, "mistaken": -2, "bug": -2, "bugs": -2,
  "stupid": -3, "idiot": -3, "fool": -2, "foolish": -2, "silly": -1,
  "lonely": -2, "alone": -1, "depressed": -3, "depression": -3, "gloomy": -2,
  "sick": -2, "ill": -2, "disease": -2, "crying": -2, "cry": -1,
  "unhappy": -2, "unsuccessful": -2, "unfriendly": -2, "worthless": -4,
  "terrible": -3, "horrid": -3, "nasty": -3, "shame": -2, "guilt": -2, "guilty": -3,
  "suspicious": -2, "fake": -3, "phoney": -3, "liar": -3, "lying": -3,
  "rude": -2, "rudely": -2, "mean": -2, "harsh": -2, "severely": -2,
  "never": -1, "lost": -1, "lose": -2, "losing": -2, "loss": -2,
};

// Intensifiers (words that increase emotion strength)
const INTENSIFIERS = [
  "very", "extremely", "really", "so", "super", "highly", "completely",
  "absolutely", "remarkably", "unbelievably", "incredibly", "decidedly"
];

// Negation Words (words that reverse emotion valence)
const NEGATIONS = [
  "not", "no", "never", "without", "lack", "lacks", "lacking",
  "don't", "dont", "doesn't", "doesnt", "haven't", "havent",
  "hadn't", "hadnt", "isn't", "isnt", "aren't", "arent",
  "wasn't", "wasnt", "weren't", "werent", "can't", "cant",
  "cannot", "couldn't", "couldnt", "won't", "wont", "wouldn't", "wouldnt"
];

// DOM elements cache
const textInput = document.getElementById("text-input");
const wordCountBadge = document.getElementById("word-count-badge");
const typingStatus = document.getElementById("typing-status");
const sentimentLabel = document.getElementById("sentiment-label");
const sentimentPercentage = document.getElementById("sentiment-percentage");
const avatarGlow = document.getElementById("avatar-glow");

// Face SVG elements
const avatarBase = document.getElementById("avatar-base");
const leftEye = document.getElementById("eye-l");
const rightEye = document.getElementById("eye-r");
const leftEyebrow = document.getElementById("eyebrow-l");
const rightEyebrow = document.getElementById("eyebrow-r");
const mouth = document.getElementById("avatar-mouth");
const blushLeft = document.getElementById("blush-left");
const blushRight = document.getElementById("blush-right");

// Gradient stops
const gradStart = document.getElementById("grad-start");
const gradEnd = document.getElementById("grad-end");

// Gauge elements
const gaugeFillPath = document.getElementById("gauge-fill-path");
const gaugeNeedle = document.getElementById("gauge-needle");

// Distribution elements
const distPos = document.getElementById("dist-pos");
const distNeu = document.getElementById("dist-neu");
const distNeg = document.getElementById("dist-neg");
const legendPosVal = document.getElementById("legend-pos-val");
const legendNeuVal = document.getElementById("legend-neu-val");
const legendNegVal = document.getElementById("legend-neg-val");

// Words breakdown & Stats elements
const emptyWordsState = document.getElementById("empty-words");
const wordChipsContainer = document.getElementById("word-chips");
const statChars = document.getElementById("stat-chars");
const statReadTime = document.getElementById("stat-read-time");
const statSubjectivity = document.getElementById("stat-subjectivity");
const statValence = document.getElementById("stat-valence");

// Controls
const themeToggleBtn = document.getElementById("theme-toggle");
const templateButtons = document.querySelectorAll(".btn-template");
const fileUploadInput = document.getElementById("file-upload");
const btnUpload = document.getElementById("btn-upload");

// State
let debounceTimeout = null;
let isApiServerOnline = false;
const apiStatusBadge = document.getElementById("api-status-badge");

// Initialization
document.addEventListener("DOMContentLoaded", () => {
  setupEventListeners();
  checkApiServerStatus();
  // Check API server availability every 5 seconds
  setInterval(checkApiServerStatus, 5000);
  runAnalysis(""); // Run initial blank analysis
});

// Setup Listeners
function setupEventListeners() {
  // Real-time analysis with debounce
  textInput.addEventListener("input", () => {
    setTypingState(true);
    clearTimeout(debounceTimeout);
    
    // For very large input (over 1000 characters), increase debounce slightly to avoid lag
    const textLength = textInput.value.length;
    const delay = textLength > 1000 ? 600 : 300;
    
    debounceTimeout = setTimeout(() => {
      runAnalysis(textInput.value);
      setTypingState(false);
    }, delay);
  });

  // File upload trigger
  if (btnUpload && fileUploadInput) {
    btnUpload.addEventListener("click", () => {
      fileUploadInput.click();
    });

    fileUploadInput.addEventListener("change", () => {
      const file = fileUploadInput.files[0];
      if (file) {
        handleFileUpload(file);
      }
    });
  }

  // Drag and drop support on textarea
  textInput.addEventListener("dragover", (e) => {
    e.preventDefault();
    textInput.style.borderColor = "var(--input-focus)";
    textInput.style.boxShadow = "0 0 0 4px var(--input-focus-shadow)";
  });

  textInput.addEventListener("dragleave", () => {
    textInput.style.borderColor = "";
    textInput.style.boxShadow = "";
  });

  textInput.addEventListener("drop", (e) => {
    e.preventDefault();
    textInput.style.borderColor = "";
    textInput.style.boxShadow = "";
    const file = e.dataTransfer.files[0];
    if (file) {
      handleFileUpload(file);
    }
  });

  // Template buttons
  templateButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      const text = btn.getAttribute("data-text");
      textInput.value = text;
      textInput.focus();
      runAnalysis(text);
    });
  });

  // Theme Toggle
  themeToggleBtn.addEventListener("click", () => {
    const isDark = document.body.classList.contains("dark-theme");
    if (isDark) {
      document.body.classList.remove("dark-theme");
      document.body.classList.add("light-theme");
    } else {
      document.body.classList.remove("light-theme");
      document.body.classList.add("dark-theme");
    }
  });
}

// Handle text file loading
function handleFileUpload(file) {
  const reader = new FileReader();
  setTypingState(true);
  reader.onload = (e) => {
    const text = e.target.result;
    textInput.value = text;
    runAnalysis(text);
    setTypingState(false);
  };
  reader.readAsText(file);
}

// Indicator helper
function setTypingState(isTyping) {
  if (isTyping) {
    typingStatus.classList.add("analyzing");
    typingStatus.innerHTML = `<span class="dot"></span> Analyzing...`;
  } else {
    typingStatus.classList.remove("analyzing");
    typingStatus.innerHTML = `<span class="dot"></span> Ready`;
  }
}

// Sentiment Engine Logic
function analyzeSentiment(text) {
  if (!text || text.trim() === "") {
    return {
      score: 0,
      comparative: 0,
      positiveWords: [],
      negativeWords: [],
      posScore: 0,
      negScore: 0,
      neutralCount: 0,
      totalWordsCount: 0
    };
  }

  // Tokenize text into words (alphanumeric, lowercase)
  const words = text
    .toLowerCase()
    .replace(/[.,\/#!$%\^&\*;:{}=\-_`~()?"']/g, " ")
    .split(/\s+/);
  
  const filteredWords = words.filter(w => w.length > 0);
  const totalWordsCount = filteredWords.length;

  let totalScore = 0;
  let posScore = 0;
  let negScore = 0;
  let matchesList = [];
  let neutralCount = 0;

  for (let i = 0; i < filteredWords.length; i++) {
    const word = filteredWords[i];
    let score = LEXICON[word] || 0;
    
    if (score !== 0) {
      let multiplier = 1;
      let isNegated = false;

      // Look back for intensifiers or negations (up to 2 words back)
      for (let lookback = 1; lookback <= 2; lookback++) {
        const index = i - lookback;
        if (index >= 0) {
          const prevWord = filteredWords[index];
          if (INTENSIFIERS.includes(prevWord)) {
            multiplier *= 1.5;
          }
          if (NEGATIONS.includes(prevWord)) {
            isNegated = true;
          }
        }
      }

      // Apply modifications
      let finalWordScore = score * multiplier;
      if (isNegated) {
        finalWordScore = -finalWordScore; // Reverse polarity
      }

      totalScore += finalWordScore;
      if (finalWordScore > 0) {
        posScore += finalWordScore;
      } else {
        negScore += Math.abs(finalWordScore);
      }

      matchesList.push({
        word: word,
        score: finalWordScore,
        original: score,
        negated: isNegated,
        intensified: multiplier > 1
      });
    } else {
      neutralCount++;
    }
  }

  // Separate positive and negative matching tokens
  const positiveWords = matchesList.filter(item => item.score > 0);
  const negativeWords = matchesList.filter(item => item.score < 0);

  const comparative = totalWordsCount > 0 ? (totalScore / totalWordsCount) : 0;

  return {
    score: totalScore,
    comparative: comparative,
    positiveWords: positiveWords,
    negativeWords: negativeWords,
    posScore: posScore,
    negScore: negScore,
    neutralCount: totalWordsCount - (positiveWords.length + negativeWords.length),
    totalWordsCount: totalWordsCount
  };
}

// Main Execution Control
function runAnalysis(text) {
  const cleanText = text.trim();
  const wordsCount = cleanText === "" ? 0 : cleanText.split(/\s+/).filter(w => w.length > 0).length;
  
  // Update Left-Panel UI info
  wordCountBadge.innerText = `${wordsCount} ${wordsCount === 1 ? 'word' : 'words'}`;

  if (isApiServerOnline && cleanText !== "") {
    setTypingState(true);
    fetch("http://127.0.0.1:5000/api/analyze", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ text: text })
    })
      .then(res => res.json())
      .then(data => {
        setTypingState(false);
        if (data.error) {
          console.error(data.error);
          runLexiconAnalysis(text);
          return;
        }

        // Map Flask AI results into dashboard variables
        const valScore = data.sentiment === "positive" ? (data.confidence / 100) : (data.sentiment === "negative" ? -(data.confidence / 100) : 0);
        
        // Calculate metrics
        const charsCount = text.length;
        const estReadTime = Math.ceil(wordsCount / (200 / 60));
        const subjectivityRatio = wordsCount > 0 ? (data.top_features.length / wordsCount) * 100 : 0;

        // Render AI statistics to UI
        updateDashboardWithAiData(data, charsCount, estReadTime, subjectivityRatio, valScore);
      })
      .catch(err => {
        console.error("AI Inference error, reverting to local lexicon:", err);
        setTypingState(false);
        runLexiconAnalysis(text);
      });
  } else {
    runLexiconAnalysis(text);
  }
}

// Local Lexicon analysis fallback
function runLexiconAnalysis(text) {
  const result = analyzeSentiment(text);
  const charsCount = text.length;
  const wordsCount = result.totalWordsCount;
  const estReadTime = Math.ceil(wordsCount / (200 / 60));
  const emotionalWordsCount = result.positiveWords.length + result.negativeWords.length;
  const subjectivityRatio = wordsCount > 0 ? (emotionalWordsCount / wordsCount) * 100 : 0;
  const valScore = result.comparative;

  updateDashboard(result, charsCount, estReadTime, subjectivityRatio, valScore);
}

// UI Rendering Engine
function updateDashboard(result, chars, readTime, subjectivity, valence) {
  // 1. Determine Sentiment Grade
  let grade = "neutral";
  let labelText = "Neutral";
  let badgeClass = "badge-neutral";
  let glowClass = "glow-neutral";
  let scorePercent = 0; // Scaled percentage from -100% to +100% represented as a positive UI dial 0-100%

  const baseScore = result.score;
  const comp = result.comparative;

  if (baseScore > 0) {
    if (comp > 0.4) {
      grade = "ecstatic";
      labelText = "Ecstatic";
      badgeClass = "badge-ecstatic";
      glowClass = "glow-ecstatic";
    } else {
      grade = "happy";
      labelText = "Positive";
      badgeClass = "badge-happy";
      glowClass = "glow-happy";
    }
    // Scale score to percentage
    scorePercent = Math.min(Math.round(comp * 100 * 2.5), 100);
  } else if (baseScore < 0) {
    if (comp < -0.4) {
      grade = "angry";
      labelText = "Highly Negative";
      badgeClass = "badge-angry";
      glowClass = "glow-angry";
    } else {
      grade = "sad";
      labelText = "Slightly Negative";
      badgeClass = "badge-sad";
      glowClass = "glow-sad";
    }
    // Scale score to percentage
    scorePercent = Math.min(Math.round(Math.abs(comp) * 100 * 2.5), 100);
  } else {
    grade = "neutral";
    labelText = result.totalWordsCount > 0 ? "Neutral" : "Awaiting Input";
    badgeClass = "badge-neutral";
    glowClass = "glow-neutral";
    scorePercent = 0;
  }

  // Update badge & score text
  sentimentLabel.innerText = labelText;
  sentimentLabel.className = `badge ${badgeClass}`;
  sentimentPercentage.innerText = scorePercent;

  // Update Glowing aura behind avatar
  avatarGlow.className = `avatar-glow ${glowClass}`;

  // 2. Animate and shape-shift the Avatar SVG Face
  updateAvatarFace(grade);

  // 3. Update the Sentiment Gauge
  updateGauge(comp);

  // 4. Update Emotion Distribution bar
  updateDistribution(result);

  // 5. Update Keywords / Chips
  updateKeywordChips(result);

  // 6. Update Detail Metrics
  statChars.innerText = chars;
  statReadTime.innerText = `${readTime}s`;
  statSubjectivity.innerText = `${Math.round(subjectivity)}%`;
  statValence.innerText = valence.toFixed(2);
}

// Avatar Shape Shifts
function updateAvatarFace(grade) {
  // Clear any existing dynamic color transformations
  let colorStart = "#FFDD4A";
  let colorEnd = "#FFC000";
  let mouthPath = "M 35 62 Q 50 62 65 62"; // Neutral line
  let leftEyebrowPath = "M 26 38 H 42"; // Straight
  let rightEyebrowPath = "M 58 38 H 74"; // Straight
  let eyeCy = "45";
  let eyeR = "4";
  let eyeFill = "#1e293b";
  let blushOpacity = "0.2";
  let blushRx = "6";

  switch (grade) {
    case "ecstatic":
      colorStart = "#34d399"; // Green tint
      colorEnd = "#059669";
      mouthPath = "M 33 58 Q 50 78 67 58 Z"; // Ecstatic open mouth smile
      leftEyebrowPath = "M 26 33 Q 34 30 42 33"; // Happy arches
      rightEyebrowPath = "M 58 33 Q 66 30 74 33";
      blushOpacity = "0.6";
      blushRx = "9";
      break;
    
    case "happy":
      colorStart = "#6ee7b7"; // Light Green tint
      colorEnd = "#10b981";
      mouthPath = "M 33 58 Q 50 72 67 58"; // Curve smile
      leftEyebrowPath = "M 26 35 C 30 33, 38 33, 42 35";
      rightEyebrowPath = "M 58 35 C 62 33, 70 33, 74 35";
      blushOpacity = "0.4";
      break;

    case "neutral":
      colorStart = "#FFDD4A"; // Gold/Yellow
      colorEnd = "#FFC000";
      mouthPath = "M 35 62 Q 50 62 65 62";
      leftEyebrowPath = "M 26 37 H 42";
      rightEyebrowPath = "M 58 37 H 74";
      blushOpacity = "0.15";
      break;

    case "sad":
      colorStart = "#a5f3fc"; // Soft Blue
      colorEnd = "#06b6d4";
      mouthPath = "M 35 68 Q 50 56 65 68"; // Sad arc
      leftEyebrowPath = "M 26 35 Q 34 39 42 40"; // Outer up tilt
      rightEyebrowPath = "M 74 35 Q 66 39 58 40";
      eyeR = "3.5";
      blushOpacity = "0.05";
      break;

    case "angry":
      colorStart = "#fda4af"; // Red tint
      colorEnd = "#f43f5e";
      mouthPath = "M 33 66 Q 50 54 67 66 Z"; // Tense open mouth
      leftEyebrowPath = "M 26 34 Q 34 38 42 42"; // Inner down tilt
      rightEyebrowPath = "M 74 34 Q 66 38 58 42";
      eyeFill = "#0f172a";
      eyeR = "3.5";
      blushOpacity = "0";
      break;
  }

  // Apply visual changes with smooth CSS transitions
  gradStart.setAttribute("stop-color", colorStart);
  gradEnd.setAttribute("stop-color", colorEnd);
  mouth.setAttribute("d", mouthPath);
  leftEyebrow.setAttribute("d", leftEyebrowPath);
  rightEyebrow.setAttribute("d", rightEyebrowPath);
  leftEye.setAttribute("cy", eyeCy);
  leftEye.setAttribute("r", eyeR);
  leftEye.setAttribute("fill", eyeFill);
  rightEye.setAttribute("cy", eyeCy);
  rightEye.setAttribute("r", eyeR);
  rightEye.setAttribute("fill", eyeFill);
  blushLeft.setAttribute("opacity", blushOpacity);
  blushLeft.setAttribute("rx", blushRx);
  blushRight.setAttribute("opacity", blushOpacity);
  blushRight.setAttribute("rx", blushRx);
}

// Gauge Needle & Path Transitions
function updateGauge(comp) {
  // comp goes from -1 to 1 (in practice, it's rare to exceed -1/1, clamp it)
  const clampedComp = Math.max(-1, Math.min(1, comp));
  
  // Gauge path fill circumference is 125.6 (diameter 80 for radius 40 -> 2 * PI * r / 2 = 125.6)
  // 125.6 offset is fully empty (negative), 0 offset is fully filled (positive)
  const percentage = (clampedComp + 1) / 2; // Maps -1..1 to 0..1
  const strokeOffset = 125.6 - (percentage * 125.6);
  gaugeFillPath.style.strokeDashoffset = strokeOffset;

  // Change Gauge Path Color based on sentiment
  let gaugeColor = "var(--input-focus)";
  if (clampedComp > 0.1) {
    gaugeColor = "var(--color-success)";
  } else if (clampedComp < -0.1) {
    gaugeColor = "var(--color-danger)";
  } else {
    gaugeColor = "var(--color-warning)";
  }
  gaugeFillPath.style.stroke = gaugeColor;

  // Rotate Needle: -90deg is fully negative, 90deg is fully positive
  const rotationAngle = clampedComp * 90;
  gaugeNeedle.style.transform = `translateX(-50%) rotate(${rotationAngle}deg)`;
}

// Distribution segments calculation
function updateDistribution(result) {
  const total = result.posScore + result.negScore + result.neutralCount;

  if (total === 0) {
    // Standard default state (even thirds)
    distPos.style.width = "0%";
    distNeu.style.width = "100%";
    distNeg.style.width = "0%";
    legendPosVal.innerText = "0%";
    legendNeuVal.innerText = "100%";
    legendNegVal.innerText = "0%";
    return;
  }

  // Calculate percentages
  const posPct = Math.round((result.posScore / total) * 100);
  const negPct = Math.round((result.negScore / total) * 100);
  const neuPct = 100 - (posPct + negPct);

  // Apply widths
  distPos.style.width = `${posPct}%`;
  distNeu.style.width = `${neuPct}%`;
  distNeg.style.width = `${negPct}%`;

  // Apply text values
  legendPosVal.innerText = `${posPct}%`;
  legendNeuVal.innerText = `${neuPct}%`;
  legendNegVal.innerText = `${negPct}%`;
}

// Key Chips updates
function updateKeywordChips(result) {
  const allMatches = [...result.positiveWords, ...result.negativeWords];

  if (allMatches.length === 0) {
    emptyWordsState.classList.remove("hidden");
    wordChipsContainer.classList.add("hidden");
    wordChipsContainer.innerHTML = "";
    return;
  }

  emptyWordsState.classList.add("hidden");
  wordChipsContainer.classList.remove("hidden");
  wordChipsContainer.innerHTML = "";

  // Render unique chips, sorting by emotional intensity and capping at 30 to prevent UI lag on huge inputs
  const renderedWords = new Set();
  const sortedMatches = allMatches
    .sort((a, b) => Math.abs(b.score) - Math.abs(a.score))
    .slice(0, 30);

  // Use a DocumentFragment for batch appending (better performance for DOM rendering)
  const fragment = document.createDocumentFragment();

  sortedMatches.forEach(match => {
    const wordKey = match.word;
    if (renderedWords.has(wordKey)) return;
    renderedWords.add(wordKey);

    const isPositive = match.score > 0;
    const chip = document.createElement("span");
    chip.className = `chip ${isPositive ? 'chip-pos' : 'chip-neg'}`;

    // Add extra indicators for negation or intensifiers
    let indicators = "";
    if (match.negated) indicators += `<i data-lucide="corner-down-left" style="width: 10px; height: 10px;"></i> `;
    if (match.intensified) indicators += `<i data-lucide="zap" style="width: 10px; height: 10px;"></i> `;

    chip.innerHTML = `
      ${indicators}
      ${match.word}
      <span class="chip-score">${match.score > 0 ? '+' : ''}${match.score.toFixed(1)}</span>
    `;
    fragment.appendChild(chip);
  });

  wordChipsContainer.appendChild(fragment);

  // Re-run Lucide in container
  lucide.createIcons({
    attrs: {
      class: 'lucide-inline-icon'
    }
  });
}

// Check Flask server availability
function checkApiServerStatus() {
  fetch("http://127.0.0.1:5000/api/ping")
    .then(res => res.json())
    .then(data => {
      if (data.status === "online") {
        if (!isApiServerOnline) {
          isApiServerOnline = true;
          apiStatusBadge.className = "badge-status online";
          apiStatusBadge.innerHTML = `<span class="dot-status"></span> AI Server Mode`;
          runAnalysis(textInput.value);
        }
      } else {
        setOfflineMode();
      }
    })
    .catch(() => {
      setOfflineMode();
    });
}

// Transition to offline lexicon
function setOfflineMode() {
  if (isApiServerOnline) {
    isApiServerOnline = false;
    apiStatusBadge.className = "badge-status offline";
    apiStatusBadge.innerHTML = `<span class="dot-status"></span> Lexicon Mode`;
    runAnalysis(textInput.value);
  }
}

// Update dashboard using Machine Learning inference data
function updateDashboardWithAiData(data, chars, readTime, subjectivity, valence) {
  let grade = "neutral";
  let labelText = "Neutral";
  let badgeClass = "badge-neutral";
  let glowClass = "glow-neutral";
  let scorePercent = Math.round(data.confidence);

  if (data.sentiment === "positive") {
    if (scorePercent > 80) {
      grade = "ecstatic";
      labelText = "Ecstatic";
      badgeClass = "badge-ecstatic";
      glowClass = "glow-ecstatic";
    } else {
      grade = "happy";
      labelText = "Positive";
      badgeClass = "badge-happy";
      glowClass = "glow-happy";
    }
  } else if (data.sentiment === "negative") {
    if (scorePercent > 80) {
      grade = "angry";
      labelText = "Highly Negative";
      badgeClass = "badge-angry";
      glowClass = "glow-angry";
    } else {
      grade = "sad";
      labelText = "Slightly Negative";
      badgeClass = "badge-sad";
      glowClass = "glow-sad";
    }
  } else {
    grade = "neutral";
    labelText = "Neutral";
    badgeClass = "badge-neutral";
    glowClass = "glow-neutral";
    scorePercent = 0;
  }

  // Update badge & score text
  sentimentLabel.innerText = labelText;
  sentimentLabel.className = `badge ${badgeClass}`;
  sentimentPercentage.innerText = scorePercent;

  // Update Glowing aura behind avatar
  avatarGlow.className = `avatar-glow ${glowClass}`;

  // Update Avatar SVG Face
  updateAvatarFace(grade);

  // Update the Sentiment Gauge
  updateGauge(valence);

  // Update Emotion Distribution bar using actual model probabilities
  const posPct = Math.round((data.probabilities.positive || 0) * 100);
  const negPct = Math.round((data.probabilities.negative || 0) * 100);
  const neuPct = Math.max(0, 100 - (posPct + negPct));

  distPos.style.width = `${posPct}%`;
  distNeu.style.width = `${neuPct}%`;
  distNeg.style.width = `${negPct}%`;

  legendPosVal.innerText = `${posPct}%`;
  legendNeuVal.innerText = `${neuPct}%`;
  legendNegVal.innerText = `${negPct}%`;

  // Update Keywords / Chips using top AI features
  updateAiKeywordChips(data.top_features);

  // Update Detail Metrics
  statChars.innerText = chars;
  statReadTime.innerText = `${readTime}s`;
  statSubjectivity.innerText = `${Math.round(subjectivity)}%`;
  statValence.innerText = valence.toFixed(2);
}

// Display AI coefficients as visual chips
function updateAiKeywordChips(topFeatures) {
  if (!topFeatures || topFeatures.length === 0) {
    emptyWordsState.classList.remove("hidden");
    wordChipsContainer.classList.add("hidden");
    wordChipsContainer.innerHTML = "";
    return;
  }

  emptyWordsState.classList.add("hidden");
  wordChipsContainer.classList.remove("hidden");
  wordChipsContainer.innerHTML = "";

  const fragment = document.createDocumentFragment();

  topFeatures.forEach(feat => {
    const isPositive = feat.score > 0;
    const chip = document.createElement("span");
    chip.className = `chip ${isPositive ? 'chip-pos' : 'chip-neg'}`;

    chip.innerHTML = `
      <i data-lucide="cpu" style="width: 10px; height: 10px;"></i>
      ${feat.word}
      <span class="chip-score">${feat.score > 0 ? '+' : ''}${feat.score.toFixed(2)}</span>
    `;
    fragment.appendChild(chip);
  });

  wordChipsContainer.appendChild(fragment);

  // Re-run Lucide in container
  lucide.createIcons({
    attrs: {
      class: 'lucide-inline-icon'
    }
  });
}
