import test from 'node:test';
import assert from 'node:assert/strict';
import {questions,makeQuiz} from './questions.js';
test('valid and unique questions',()=>{assert.equal(new Set(questions.map(q=>q[1])).size,questions.length);for(const q of questions){assert.equal(q.length,7);assert.equal(new Set(q.slice(2,6)).size,4)}});
test('all topic quizzes contain eight questions with valid choices',()=>{for(const topic of ['all','capitals','continents','physical']){const quiz=makeQuiz(topic);assert.equal(quiz.length,8);for(const q of quiz){assert.equal(q.choices.length,4);assert.ok(q.choices.includes(q.answer));assert.ok(topic==='all'||q.category===topic);assert.ok(q.explanation)}}});
