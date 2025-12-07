// script.js

function createYouTubeEmbed(id, start, end) {
    if (!id) {
        return '<div class="no-video">Ei videota vielä tälle tekniikalle.</div>';
    }

    const params = new URLSearchParams({
        start: start || 0
    });

    if (end && end > 0) {
        params.set("end", end);
    }

    // ?start=...&end=...
    const query = params.toString();

    return `
        <iframe
            src="https://www.youtube.com/embed/${id}?${query}&version=3&rel=0&controls=1"
            title="Aikido-tekniikka"
            allowfullscreen
        ></iframe>
    `;
}

function render() {
    const container = document.getElementById("content");
    container.innerHTML = "";

    aikidoData.forEach(level => {
        const kyuDiv = document.createElement("div");
        kyuDiv.className = "kyu";

        // Ylätunniste (esim. 6. kyu + oppimistavoitteet)
        const headerHtml = `
            <div class="kyu-header">
                <h2>${level.kyu}</h2>
            </div>
        `;

        // Oppimistavoitteet listaksi, jos määritelty
        let objectivesHtml = "";
        if (Array.isArray(level.objectives) && level.objectives.length > 0) {
            objectivesHtml = `
                <ul class="objectives">
                    ${level.objectives.map(o => `<li>${o}</li>`).join("")}
                </ul>
            `;
        }

        kyuDiv.innerHTML = headerHtml + objectivesHtml;

        // Tekniikat
        level.techniques.forEach(t => {
            const techDiv = document.createElement("div");
            techDiv.className = "technique";

            const attacksText = (t.attacks && t.attacks.length > 0)
                ? `Hyökkäykset: ${t.attacks.join(", ")}`
                : "";

            techDiv.innerHTML = `
                <h3>${t.name} <span style="font-size:0.8em;">(${t.level})</span></h3>
                <div class="meta">${attacksText}</div>
                <p>${t.description || ""}</p>
                ${createYouTubeEmbed(t.youtubeId, t.start, t.end)}
            `;

            kyuDiv.appendChild(techDiv);
        });

        container.appendChild(kyuDiv);
    });
}

render();
