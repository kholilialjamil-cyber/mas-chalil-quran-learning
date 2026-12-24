import { useCallback, useEffect, useState } from 'react';
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  updateDoc,
} from 'firebase/firestore';
import { Lock, Plus, Shield, Trash2 } from 'lucide-react';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
import { useApp } from '../context/AppContext';
import type {
  CustomLesson,
  CustomQuestion,
  GameCategoryDoc,
  ReferenceSourceDoc,
  UserProfile,
} from '../types';

type AdminTab = 'materi' | 'soal' | 'game' | 'referensi' | 'pengguna';

export function AdminPage() {
  const { user, isAdmin, setPage, showToast } = useApp();
  const [tab, setTab] = useState<AdminTab>('materi');
  const [lessons, setLessons] = useState<CustomLesson[]>([]);
  const [questions, setQuestions] = useState<CustomQuestion[]>([]);
  const [categories, setCategories] = useState<GameCategoryDoc[]>([]);
  const [references, setReferences] = useState<ReferenceSourceDoc[]>([]);
  const [users, setUsers] = useState<UserProfile[]>([]);
  const [loading, setLoading] = useState(false);

  // Forms
  const [lessonForm, setLessonForm] = useState({ title: '', level: 5, category: 'Tajwid', arabicText: '', explanation: '', audioUrl: '', reference: '' });
  const [questionForm, setQuestionForm] = useState({ level: 5, question: '', optA: '', optB: '', optC: '', optD: '', correctIndex: 0, explanation: '' });
  const [catForm, setCatForm] = useState({ name: '', description: '' });
  const [refForm, setRefForm] = useState({ title: '', author: '', riwayat: "Hafs 'an Ashim", notes: '' });

  const loadAll = useCallback(async () => {
    if (!user || !isAdmin) return;
    setLoading(true);
    try {
      const [lSnap, qSnap, cSnap, rSnap, uSnap] = await Promise.all([
        getDocs(query(collection(db, 'customLessons'), orderBy('createdAt', 'desc'), limit(50))),
        getDocs(query(collection(db, 'customQuestions'), orderBy('createdAt', 'desc'), limit(50))),
        getDocs(query(collection(db, 'gameCategories'), limit(30))),
        getDocs(query(collection(db, 'references'), limit(30))),
        getDocs(query(collection(db, 'users'), limit(50))),
      ]);
      setLessons(lSnap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<CustomLesson, 'id'>) })));
      setQuestions(qSnap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<CustomQuestion, 'id'>) })));
      setCategories(cSnap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<GameCategoryDoc, 'id'>) })));
      setReferences(rSnap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<ReferenceSourceDoc, 'id'>) })));
      setUsers(uSnap.docs.map((d) => ({ ...(d.data() as UserProfile), uid: d.id })));
    } catch (err) {
      console.error('Admin load error:', err);
    } finally {
      setLoading(false);
    }
  }, [user, isAdmin]);

  useEffect(() => {
    loadAll();
  }, [loadAll]);

  if (!user || !isAdmin) {
    return (
      <div className="max-w-lg mx-auto py-16 text-center space-y-4">
        <div className="w-14 h-14 rounded-2xl bg-[#FBF6EB] dark:bg-[#1D2118] border border-[#E4CFA0] dark:border-[#4F4326] flex items-center justify-center mx-auto">
          <Lock className="w-6 h-6 text-[#B48A3E]" />
        </div>
        <h1 className="font-display text-2xl font-semibold text-[#13221C] dark:text-[#F1EFE9]">
          Halaman Khusus Admin / Pengelola
        </h1>
        <p className="text-sm text-[#4A5E56] dark:text-[#A8B8B0]">
          Area ini dilindungi autentikasi dan hak akses pengelola terverifikasi. Silakan masuk dengan akun admin untuk mengelola materi, bank soal, kategori game, dan referensi.
        </p>
        <button
          type="button"
          onClick={() => setPage('auth')}
          className="px-5 py-2.5 rounded-lg bg-[#047857] text-white text-sm font-medium cursor-pointer"
        >
          Masuk dengan Akun Google
        </button>
      </div>
    );
  }

  const handleAddLesson = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!lessonForm.title.trim() || !lessonForm.explanation.trim()) return;
    try {
      await addDoc(collection(db, 'customLessons'), {
        authorId: user.uid,
        title: lessonForm.title.trim().slice(0, 160),
        level: Number(lessonForm.level),
        category: lessonForm.category.trim().slice(0, 80),
        arabicText: lessonForm.arabicText.trim().slice(0, 600),
        transliteration: '',
        explanation: lessonForm.explanation.trim().slice(0, 2000),
        audioUrl: lessonForm.audioUrl.trim().slice(0, 500),
        reference: (lessonForm.reference.trim() || "Mushaf Hafs 'an Ashim").slice(0, 300),
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      setLessonForm({ title: '', level: 5, category: 'Tajwid', arabicText: '', explanation: '', audioUrl: '', reference: '' });
      showToast('Materi tambahan berhasil disimpan.');
      loadAll();
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, 'customLessons');
    }
  };

  const handleDeleteLesson = async (id: string) => {
    try {
      await deleteDoc(doc(db, 'customLessons', id));
      setLessons((prev) => prev.filter((l) => l.id !== id));
      showToast('Materi dihapus.');
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, `customLessons/${id}`);
    }
  };

  const handleAddQuestion = async (e: React.FormEvent) => {
    e.preventDefault();
    const opts = [questionForm.optA, questionForm.optB, questionForm.optC, questionForm.optD].map((s) => s.trim()).filter(Boolean);
    if (!questionForm.question.trim() || opts.length < 2) return;
    try {
      await addDoc(collection(db, 'customQuestions'), {
        authorId: user.uid,
        level: Number(questionForm.level),
        question: questionForm.question.trim().slice(0, 500),
        options: opts,
        correctIndex: Math.min(opts.length - 1, Math.max(0, Number(questionForm.correctIndex))),
        explanation: (questionForm.explanation.trim() || 'Sesuai kaidah ilmu tajwid.').slice(0, 600),
        createdAt: serverTimestamp(),
      });
      setQuestionForm({ level: 5, question: '', optA: '', optB: '', optC: '', optD: '', correctIndex: 0, explanation: '' });
      showToast('Soal baru berhasil ditambahkan.');
      loadAll();
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, 'customQuestions');
    }
  };

  const handleAddCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!catForm.name.trim()) return;
    try {
      await addDoc(collection(db, 'gameCategories'), {
        authorId: user.uid,
        name: catForm.name.trim().slice(0, 80),
        description: catForm.description.trim().slice(0, 300),
        active: true,
        updatedAt: serverTimestamp(),
      });
      setCatForm({ name: '', description: '' });
      showToast('Kategori game ditambahkan.');
      loadAll();
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, 'gameCategories');
    }
  };

  const toggleCategory = async (cat: GameCategoryDoc) => {
    try {
      await updateDoc(doc(db, 'gameCategories', cat.id), {
        active: !cat.active,
        updatedAt: serverTimestamp(),
      });
      setCategories((prev) => prev.map((c) => (c.id === cat.id ? { ...c, active: !c.active } : c)));
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, `gameCategories/${cat.id}`);
    }
  };

  const handleAddReference = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!refForm.title.trim() || !refForm.author.trim()) return;
    try {
      await addDoc(collection(db, 'references'), {
        authorId: user.uid,
        title: refForm.title.trim().slice(0, 160),
        author: refForm.author.trim().slice(0, 120),
        riwayat: refForm.riwayat.trim().slice(0, 100),
        notes: refForm.notes.trim().slice(0, 500),
        createdAt: serverTimestamp(),
      });
      setRefForm({ title: '', author: '', riwayat: "Hafs 'an Ashim", notes: '' });
      showToast('Sumber referensi ditambahkan.');
      loadAll();
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, 'references');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs font-mono text-[#B48A3E] flex items-center gap-1.5">
            <Shield className="w-3.5 h-3.5" /> Panel Pengelola Terautentikasi
          </p>
          <h1 className="font-display text-3xl font-semibold text-[#13221C] dark:text-[#F1EFE9] mt-1">
            Dashboard Admin
          </h1>
        </div>
        <div className="flex flex-wrap gap-1 p-1 bg-[#EFEAE0] dark:bg-[#182A23] rounded-lg">
          {[
            { k: 'materi', l: 'Materi & Audio' },
            { k: 'soal', l: 'Bank Soal' },
            { k: 'game', l: 'Kategori Game' },
            { k: 'referensi', l: 'Referensi' },
            { k: 'pengguna', l: `Pengguna (${users.length})` },
          ].map((t) => (
            <button
              key={t.k}
              type="button"
              onClick={() => setTab(t.k as AdminTab)}
              className={`px-3 py-1.5 rounded-md text-xs font-medium cursor-pointer whitespace-nowrap ${
                tab === t.k ? 'bg-white dark:bg-[#047857] text-[#13221C] dark:text-white shadow-sm' : 'text-[#4A5E56] dark:text-[#A8B8B0]'
              }`}
            >
              {t.l}
            </button>
          ))}
        </div>
      </div>

      {loading && <p className="text-xs text-[#4A5E56]">Memuat data Firestore...</p>}

      {tab === 'materi' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <form onSubmit={handleAddLesson} className="lg:col-span-5 p-6 rounded-2xl bg-white dark:bg-[#12201B] border border-[#E5DFD3] dark:border-[#1E332B] space-y-3 h-fit">
            <h2 className="font-semibold text-sm">Tambah Materi & Audio</h2>
            <input required placeholder="Judul materi" value={lessonForm.title} onChange={(e) => setLessonForm({ ...lessonForm, title: e.target.value })} className="w-full px-3 py-2 rounded-lg bg-[#FAF8F3] dark:bg-[#0B1411] border border-[#DCD5C7] dark:border-[#243B32] text-sm" />
            <div className="grid grid-cols-2 gap-2">
              <select value={lessonForm.level} onChange={(e) => setLessonForm({ ...lessonForm, level: Number(e.target.value) })} className="px-3 py-2 rounded-lg bg-[#FAF8F3] dark:bg-[#0B1411] border border-[#DCD5C7] dark:border-[#243B32] text-sm">
                {[1, 2, 3, 4, 5, 6, 7].map((l) => <option key={l} value={l}>Level {l}</option>)}
              </select>
              <input placeholder="Kategori" value={lessonForm.category} onChange={(e) => setLessonForm({ ...lessonForm, category: e.target.value })} className="px-3 py-2 rounded-lg bg-[#FAF8F3] dark:bg-[#0B1411] border border-[#DCD5C7] dark:border-[#243B32] text-sm" />
            </div>
            <input placeholder="Contoh teks Arab (opsional)" dir="rtl" value={lessonForm.arabicText} onChange={(e) => setLessonForm({ ...lessonForm, arabicText: e.target.value })} className="w-full px-3 py-2 rounded-lg bg-[#FAF8F3] dark:bg-[#0B1411] border border-[#DCD5C7] dark:border-[#243B32] font-arabic text-xl" />
            <input placeholder="URL Audio (mp3 tepercaya, opsional)" value={lessonForm.audioUrl} onChange={(e) => setLessonForm({ ...lessonForm, audioUrl: e.target.value })} className="w-full px-3 py-2 rounded-lg bg-[#FAF8F3] dark:bg-[#0B1411] border border-[#DCD5C7] dark:border-[#243B32] text-sm" />
            <textarea required rows={3} placeholder="Penjelasan ringkas dan terverifikasi..." value={lessonForm.explanation} onChange={(e) => setLessonForm({ ...lessonForm, explanation: e.target.value })} className="w-full px-3 py-2 rounded-lg bg-[#FAF8F3] dark:bg-[#0B1411] border border-[#DCD5C7] dark:border-[#243B32] text-sm" />
            <input placeholder="Sumber referensi kitab/mushaf" value={lessonForm.reference} onChange={(e) => setLessonForm({ ...lessonForm, reference: e.target.value })} className="w-full px-3 py-2 rounded-lg bg-[#FAF8F3] dark:bg-[#0B1411] border border-[#DCD5C7] dark:border-[#243B32] text-sm" />
            <button type="submit" className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-lg bg-[#047857] text-white text-sm font-medium cursor-pointer">
              <Plus className="w-4 h-4" /> Simpan Materi
            </button>
          </form>

          <div className="lg:col-span-7 p-6 rounded-2xl bg-white dark:bg-[#12201B] border border-[#E5DFD3] dark:border-[#1E332B] space-y-3">
            <h2 className="font-semibold text-sm">Daftar Materi Tambahan ({lessons.length})</h2>
            {lessons.length === 0 ? (
              <p className="text-xs text-[#4A5E56] py-6">Belum ada materi tambahan. Gunakan formulir di samping untuk menambahkan.</p>
            ) : (
              <div className="divide-y divide-[#EFEAE0] dark:divide-[#1E332B]">
                {lessons.map((l) => (
                  <div key={l.id} className="py-3 flex items-start justify-between gap-4">
                    <div>
                      <p className="text-sm font-medium">Level {l.level} · {l.title}</p>
                      <p className="text-xs text-[#4A5E56] dark:text-[#A8B8B0] mt-0.5 line-clamp-2">{l.explanation}</p>
                      <p className="text-[11px] text-[#B48A3E] mt-1">Ref: {l.reference}</p>
                    </div>
                    <button type="button" onClick={() => handleDeleteLesson(l.id)} className="p-2 text-red-600 hover:bg-red-50 rounded-lg cursor-pointer" aria-label="Hapus materi">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {tab === 'soal' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <form onSubmit={handleAddQuestion} className="lg:col-span-5 p-6 rounded-2xl bg-white dark:bg-[#12201B] border border-[#E5DFD3] dark:border-[#1E332B] space-y-3 h-fit">
            <h2 className="font-semibold text-sm">Tambah Soal Kuis</h2>
            <select value={questionForm.level} onChange={(e) => setQuestionForm({ ...questionForm, level: Number(e.target.value) })} className="w-full px-3 py-2 rounded-lg bg-[#FAF8F3] dark:bg-[#0B1411] border border-[#DCD5C7] dark:border-[#243B32] text-sm">
              {[1, 2, 3, 4, 5, 6, 7].map((l) => <option key={l} value={l}>Level {l}</option>)}
            </select>
            <textarea required rows={2} placeholder="Pertanyaan soal" value={questionForm.question} onChange={(e) => setQuestionForm({ ...questionForm, question: e.target.value })} className="w-full px-3 py-2 rounded-lg bg-[#FAF8F3] dark:bg-[#0B1411] border border-[#DCD5C7] dark:border-[#243B32] text-sm" />
            <div className="grid grid-cols-2 gap-2">
              <input required placeholder="Opsi A" value={questionForm.optA} onChange={(e) => setQuestionForm({ ...questionForm, optA: e.target.value })} className="px-3 py-2 rounded-lg bg-[#FAF8F3] dark:bg-[#0B1411] border border-[#DCD5C7] dark:border-[#243B32] text-xs" />
              <input required placeholder="Opsi B" value={questionForm.optB} onChange={(e) => setQuestionForm({ ...questionForm, optB: e.target.value })} className="px-3 py-2 rounded-lg bg-[#FAF8F3] dark:bg-[#0B1411] border border-[#DCD5C7] dark:border-[#243B32] text-xs" />
              <input placeholder="Opsi C" value={questionForm.optC} onChange={(e) => setQuestionForm({ ...questionForm, optC: e.target.value })} className="px-3 py-2 rounded-lg bg-[#FAF8F3] dark:bg-[#0B1411] border border-[#DCD5C7] dark:border-[#243B32] text-xs" />
              <input placeholder="Opsi D" value={questionForm.optD} onChange={(e) => setQuestionForm({ ...questionForm, optD: e.target.value })} className="px-3 py-2 rounded-lg bg-[#FAF8F3] dark:bg-[#0B1411] border border-[#DCD5C7] dark:border-[#243B32] text-xs" />
            </div>
            <select value={questionForm.correctIndex} onChange={(e) => setQuestionForm({ ...questionForm, correctIndex: Number(e.target.value) })} className="w-full px-3 py-2 rounded-lg bg-[#FAF8F3] dark:bg-[#0B1411] border border-[#DCD5C7] dark:border-[#243B32] text-sm">
              <option value={0}>Jawaban Benar: Opsi A</option>
              <option value={1}>Jawaban Benar: Opsi B</option>
              <option value={2}>Jawaban Benar: Opsi C</option>
              <option value={3}>Jawaban Benar: Opsi D</option>
            </select>
            <input placeholder="Pembahasan jawaban" value={questionForm.explanation} onChange={(e) => setQuestionForm({ ...questionForm, explanation: e.target.value })} className="w-full px-3 py-2 rounded-lg bg-[#FAF8F3] dark:bg-[#0B1411] border border-[#DCD5C7] dark:border-[#243B32] text-sm" />
            <button type="submit" className="w-full py-2.5 rounded-lg bg-[#047857] text-white text-sm font-medium cursor-pointer">
              Simpan Soal
            </button>
          </form>
          <div className="lg:col-span-7 p-6 rounded-2xl bg-white dark:bg-[#12201B] border border-[#E5DFD3] dark:border-[#1E332B] space-y-3">
            <h2 className="font-semibold text-sm">Bank Soal Tambahan ({questions.length})</h2>
            <div className="divide-y divide-[#EFEAE0] dark:divide-[#1E332B]">
              {questions.map((q) => (
                <div key={q.id} className="py-3 flex items-start justify-between gap-4">
                  <div>
                    <p className="text-sm font-medium">Level {q.level} · {q.question}</p>
                    <p className="text-xs text-[#4A5E56] mt-0.5">{q.explanation}</p>
                  </div>
                  <button
                    type="button"
                    onClick={async () => {
                      await deleteDoc(doc(db, 'customQuestions', q.id));
                      setQuestions((prev) => prev.filter((x) => x.id !== q.id));
                    }}
                    className="p-2 text-red-600 cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
              {questions.length === 0 && <p className="text-xs text-[#4A5E56] py-6">Belum ada soal tambahan tersimpan.</p>}
            </div>
          </div>
        </div>
      )}

      {tab === 'game' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <form onSubmit={handleAddCategory} className="lg:col-span-5 p-6 rounded-2xl bg-white dark:bg-[#12201B] border border-[#E5DFD3] dark:border-[#1E332B] space-y-3 h-fit">
            <h2 className="font-semibold text-sm">Tambah Kategori Game</h2>
            <input required placeholder="Nama kategori" value={catForm.name} onChange={(e) => setCatForm({ ...catForm, name: e.target.value })} className="w-full px-3 py-2 rounded-lg bg-[#FAF8F3] dark:bg-[#0B1411] border border-[#DCD5C7] dark:border-[#243B32] text-sm" />
            <input placeholder="Deskripsi singkat" value={catForm.description} onChange={(e) => setCatForm({ ...catForm, description: e.target.value })} className="w-full px-3 py-2 rounded-lg bg-[#FAF8F3] dark:bg-[#0B1411] border border-[#DCD5C7] dark:border-[#243B32] text-sm" />
            <button type="submit" className="w-full py-2.5 rounded-lg bg-[#047857] text-white text-sm font-medium cursor-pointer">
              Simpan Kategori
            </button>
          </form>
          <div className="lg:col-span-7 p-6 rounded-2xl bg-white dark:bg-[#12201B] border border-[#E5DFD3] dark:border-[#1E332B] space-y-3">
            <h2 className="font-semibold text-sm">Kategori Game ({categories.length})</h2>
            <div className="divide-y divide-[#EFEAE0] dark:divide-[#1E332B]">
              {categories.map((c) => (
                <div key={c.id} className="py-3 flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm font-medium">{c.name}</p>
                    <p className="text-xs text-[#4A5E56]">{c.description}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => toggleCategory(c)}
                    className={`px-3 py-1 rounded-md text-xs font-medium border cursor-pointer ${
                      c.active ? 'bg-[#ECFDF5] border-[#047857] text-[#047857]' : 'bg-[#FAF8F3] border-[#DCD5C7] text-[#6A7F76]'
                    }`}
                  >
                    {c.active ? 'Aktif' : 'Nonaktif'}
                  </button>
                </div>
              ))}
              {categories.length === 0 && <p className="text-xs text-[#4A5E56] py-6">Belum ada kategori kustom.</p>}
            </div>
          </div>
        </div>
      )}

      {tab === 'referensi' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <form onSubmit={handleAddReference} className="lg:col-span-5 p-6 rounded-2xl bg-white dark:bg-[#12201B] border border-[#E5DFD3] dark:border-[#1E332B] space-y-3 h-fit">
            <h2 className="font-semibold text-sm">Tambah Sumber Referensi</h2>
            <input required placeholder="Judul kitab / mushaf" value={refForm.title} onChange={(e) => setRefForm({ ...refForm, title: e.target.value })} className="w-full px-3 py-2 rounded-lg bg-[#FAF8F3] dark:bg-[#0B1411] border border-[#DCD5C7] dark:border-[#243B32] text-sm" />
            <input required placeholder="Penulis / Lembaga" value={refForm.author} onChange={(e) => setRefForm({ ...refForm, author: e.target.value })} className="w-full px-3 py-2 rounded-lg bg-[#FAF8F3] dark:bg-[#0B1411] border border-[#DCD5C7] dark:border-[#243B32] text-sm" />
            <input placeholder="Riwayat bacaan" value={refForm.riwayat} onChange={(e) => setRefForm({ ...refForm, riwayat: e.target.value })} className="w-full px-3 py-2 rounded-lg bg-[#FAF8F3] dark:bg-[#0B1411] border border-[#DCD5C7] dark:border-[#243B32] text-sm" />
            <input placeholder="Catatan tambahan" value={refForm.notes} onChange={(e) => setRefForm({ ...refForm, notes: e.target.value })} className="w-full px-3 py-2 rounded-lg bg-[#FAF8F3] dark:bg-[#0B1411] border border-[#DCD5C7] dark:border-[#243B32] text-sm" />
            <button type="submit" className="w-full py-2.5 rounded-lg bg-[#047857] text-white text-sm font-medium cursor-pointer">
              Simpan Referensi
            </button>
          </form>
          <div className="lg:col-span-7 p-6 rounded-2xl bg-white dark:bg-[#12201B] border border-[#E5DFD3] dark:border-[#1E332B] space-y-3">
            <h2 className="font-semibold text-sm">Daftar Referensi ({references.length})</h2>
            <div className="divide-y divide-[#EFEAE0] dark:divide-[#1E332B]">
              {references.map((r) => (
                <div key={r.id} className="py-3 flex items-start justify-between gap-4">
                  <div>
                    <p className="text-sm font-medium">{r.title}</p>
                    <p className="text-xs text-[#4A5E56]">{r.author} · {r.riwayat}</p>
                  </div>
                  <button
                    type="button"
                    onClick={async () => {
                      await deleteDoc(doc(db, 'references', r.id));
                      setReferences((prev) => prev.filter((x) => x.id !== r.id));
                    }}
                    className="p-2 text-red-600 cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
              {references.length === 0 && <p className="text-xs text-[#4A5E56] py-6">Referensi bawaan (Tuhfatul Athfal, Al-Jazariyyah, Mushaf Utsmani) aktif di materi.</p>}
            </div>
          </div>
        </div>
      )}

      {tab === 'pengguna' && (
        <div className="rounded-2xl bg-white dark:bg-[#12201B] border border-[#E5DFD3] dark:border-[#1E332B] overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="border-b border-[#E5DFD3] dark:border-[#1E332B] text-xs text-[#4A5E56] dark:text-[#A8B8B0]">
              <tr>
                <th className="px-5 py-3 font-medium">Nama Pengguna</th>
                <th className="px-5 py-3 font-medium">Level</th>
                <th className="px-5 py-3 font-medium text-right">Materi Selesai</th>
                <th className="px-5 py-3 font-medium text-right">XP</th>
                <th className="px-5 py-3 font-medium text-right">Bintang</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EFEAE0] dark:divide-[#1E332B]">
              {users.map((u) => (
                <tr key={u.uid} className="hover:bg-[#FAF8F3] dark:hover:bg-[#162721]">
                  <td className="px-5 py-3 font-medium">{u.displayName}</td>
                  <td className="px-5 py-3 text-xs text-[#4A5E56] dark:text-[#A8B8B0]">{u.levelName}</td>
                  <td className="px-5 py-3 text-right font-mono tabular-nums">{u.completedLessonsCount}</td>
                  <td className="px-5 py-3 text-right font-mono tabular-nums">{u.xp}</td>
                  <td className="px-5 py-3 text-right font-mono tabular-nums text-[#B48A3E]">{u.stars}</td>
                </tr>
              ))}
              {users.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-5 py-8 text-center text-xs text-[#4A5E56]">Belum ada pengguna terdaftar.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
