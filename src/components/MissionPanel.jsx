import { useState } from "react";

const missions = [
  {
    id: 1,
    title: "Temel terminal kullanımını öğren",
    description: "ls ile dizin içeriğini ve pwd ile mevcut konumu göster.",
    hint: "pwd && ls",
    flag: "FLAG{ls_pwd}",
  },
  {
    id: 2,
    title: "Dosya oluştur ve dosyayı oku",
    description: "echo ile dosya oluştur, cat ile dosya içeriğini görüntüle.",
    hint: "echo 'em_t_pc' > görev.txt && cat görev.txt",
    flag: "FLAG{echo_cat}",
  },
  {
    id: 3,
    title: "Ağdaki portları tara",
    description: "Nmap kullanarak hedef laboratuvardaki açık portları keşfet.",
    hint: "nmap -sV <hedef-ip>",
    flag: "FLAG{nmap}",
  },
];

export default function MissionPanel({ completedMissions = [], targetInfo }) {
  const [openHint, setOpenHint] = useState(null);

  return (
    <div className="mission-panel">
      <div className="mission-heading">
        <div>
          <p className="eyebrow">Saldırı Senaryoları</p>
          <h2>Görev Müfredatı</h2>
        </div>
        {targetInfo && (
          <div className="target-address">
            <span>Hedef</span>
            <strong>{targetInfo.host_url}</strong>
          </div>
        )}
      </div>

      <div className="mission-list">
        {missions.map((mission) => {
          const completed = completedMissions.includes(mission.id);
          return (
            <article className={`mission-card ${completed ? "completed" : ""}`} key={mission.id}>
              <div className="mission-number">{completed ? "✓" : mission.id}</div>
              <div className="mission-content">
                <h3>{mission.title}</h3>
                <p>{mission.description}</p>
                {openHint === mission.id && (
                  <div className="mission-hint">
                    <code>{mission.hint}</code>
                    <code>Bayrak: {mission.flag}</code>
                  </div>
                )}
              </div>
              <button
                type="button"
                className="hint-button"
                onClick={() => setOpenHint(openHint === mission.id ? null : mission.id)}
              >
                {openHint === mission.id ? "İpucunu Gizle" : "İpucu"}
              </button>
            </article>
          );
        })}
      </div>
    </div>
  );
}
