import React, { useEffect, useRef, useState } from "react";

const surahs = [
  {
    id: 1,
    name: "سورة الفاتحة",
    text:
      "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ ﴿1﴾ الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ ﴿2﴾ الرَّحْمَٰنِ الرَّحِيمِ ﴿3﴾ مَالِكِ يَوْمِ الدِّينِ ﴿4﴾ إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ ﴿5﴾ اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمِ ﴿6﴾ صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ ﴿7﴾"
  },
  {
    id: 2,
    name: "سورة الإخلاص",
    text:
      "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ ﴿1﴾ قُلْ هُوَ اللَّهُ أَحَدٌ ﴿2﴾ اللَّهُ الصَّمَدُ ﴿3﴾ لَمْ يَلِدْ وَلَمْ يُولَدْ ﴿4﴾ وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ ﴿5﴾"
  }
];

export default function App() {
  const [selected, setSelected] = useState(surahs[0]);
  const [fontSize, setFontSize] = useState(26);
  const contentRef = useRef(null);

  useEffect(() => {
    const savedId = localStorage.getItem("surah");
    const savedScroll = localStorage.getItem("scroll_" + savedId);

    if (savedId) {
      const s = surahs.find(x => x.id === Number(savedId));
      if (s) setSelected(s);
    }

    setTimeout(() => {
      if (contentRef.current && savedScroll) {
        contentRef.current.scrollTop = Number(savedScroll);
      }
    }, 200);
  }, []);

  const saveScroll = () => {
    if (contentRef.current) {
      localStorage.setItem("scroll_" + selected.id, contentRef.current.scrollTop);
      localStorage.setItem("surah", selected.id);
    }
  };

  return (
    <div style={{ fontFamily: "Arial", padding: 20, direction: "rtl" }}>
      <h1>📖 القرآن الكريم</h1>

      <div style={{ display: "flex", gap: 10 }}>
        <div style={{ width: "25%" }}>
          {surahs.map(s => (
            <button
              key={s.id}
              onClick={() => {
                setSelected(s);
                localStorage.setItem("surah", s.id);
              }}
              style={{ display: "block", marginBottom: 10, width: "100%" }}
            >
              {s.name}
            </button>
          ))}
        </div>

        <div style={{ width: "75%" }}>
          <div style={{ marginBottom: 10 }}>
            <button onClick={() => setFontSize(f => f + 2)}>تكبير</button>
            <button onClick={() => setFontSize(f => f - 2)}>تصغير</button>
            <button onClick={saveScroll}>حفظ الموضع</button>
          </div>

          <div
            ref={contentRef}
            onScroll={saveScroll}
            style={{
              fontSize,
              lineHeight: 2,
              height: "70vh",
              overflowY: "scroll",
              border: "1px solid #ccc",
              padding: 10
            }}
          >
            {selected.text}
          </div>
        </div>
      </div>
    </div>
  );
}
