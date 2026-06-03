const STORAGE_KEY = 'cprep-data';

function getData() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || getDefaults();
  } catch { return getDefaults(); }
}

function getDefaults() {
  return {
    testsTaken: 0,
    questionsPracticed: 0,
    totalCorrect: 0,
    bestScore: 0,
    streak: 0,
    lastStudyDate: null,
    testHistory: [],
    topicAccuracy: {}
  };
}

function save(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

export function getStats() { return getData(); }

export function recordTest(result) {
  const data = getData();
  data.testsTaken++;
  data.questionsPracticed += result.total;
  data.totalCorrect += result.correct;
  if (result.score > data.bestScore) data.bestScore = result.score;

  const today = new Date().toDateString();
  if (data.lastStudyDate === today) {
    /* same day */
  } else if (data.lastStudyDate === new Date(Date.now() - 86400000).toDateString()) {
    data.streak++;
  } else {
    data.streak = 1;
  }
  data.lastStudyDate = today;

  data.testHistory.push({
    date: new Date().toISOString(),
    score: result.score,
    total: result.total,
    correct: result.correct,
    mode: result.mode,
    section: result.section || 'all',
    timeTaken: result.timeTaken
  });
  if (data.testHistory.length > 50) data.testHistory = data.testHistory.slice(-50);

  if (result.topicBreakdown) {
    for (const [topic, stats] of Object.entries(result.topicBreakdown)) {
      if (!data.topicAccuracy[topic]) data.topicAccuracy[topic] = { correct: 0, total: 0 };
      data.topicAccuracy[topic].correct += stats.correct;
      data.topicAccuracy[topic].total += stats.total;
    }
  }

  save(data);
  return data;
}

export function getWeakAreas() {
  const data = getData();
  const weak = [];
  for (const [topic, stats] of Object.entries(data.topicAccuracy)) {
    const accuracy = stats.total > 0 ? (stats.correct / stats.total) * 100 : 0;
    if (accuracy < 60 && stats.total >= 3) {
      weak.push({ topic, accuracy: Math.round(accuracy), total: stats.total });
    }
  }
  return weak.sort((a, b) => a.accuracy - b.accuracy);
}
