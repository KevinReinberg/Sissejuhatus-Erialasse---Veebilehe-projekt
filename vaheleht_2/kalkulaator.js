// Ootab ära, kuni terve HTML-leht on brauseris ära laetud, enne kui koodi käivitab.
// Nii on kindel, et kõik nupud ja sisestuskastid on juba lehel olemas, kui neid otsima hakatakse.
document.addEventListener("DOMContentLoaded", function () {
    
    // Otsib HTML-ist üles nupu (id="arvutaNupp") ja salvestab selle muutujasse
    const arvutaNupp = document.getElementById("arvutaNupp");

    // Paneb nupu "kuulama" hiireklikke – kui nupule vajutatakse, käivitub sisemine funktsioon
    arvutaNupp.addEventListener("click", function () {
        
        // 1. Loeme kasutaja sisestatud koordinaadid ja teisendame numbriteks:
        // .value võtab kasti kirjutatud väärtuse (tekstina)
        // parseFloat(...) muudab selle teksti päris arvuks, millega saab arvutada
        // || 0 tähendab "või 0" – kui kast jäeti tühjaks, kasutatakse arvutuses 0-i, et kood katki ei läheks
        const x1 = parseFloat(document.getElementById("x1").value) || 0;
        const y1 = parseFloat(document.getElementById("y1").value) || 0;
        const z1 = parseFloat(document.getElementById("z1").value) || 0;

        const x2 = parseFloat(document.getElementById("x2").value) || 0;
        const y2 = parseFloat(document.getElementById("y2").value) || 0;
        const z2 = parseFloat(document.getElementById("z2").value) || 0;

        // 2. Arvutame 3D vahemaa Tavamaailmas (Overworldis)
        // Leiame esmalt koordinaatide vahed (kui palju peab igal teljel liikuma)
        const deltaX = x2 - x1;
        const deltaY = y2 - y1;
        const deltaZ = z2 - z1;
        
        // Math.sqrt(...) võtab ruutjuure – see on 3D Pythagorase teoreem ehk otsetee pikkus ruumis
        const overworldKaugus = Math.sqrt(deltaX * deltaX + deltaY * deltaY + deltaZ * deltaZ);

        // 3. Arvutame vastavad Netheri portaali koordinaadid
        // X ja Z jagatakse 8-ga (1 plokk Netheris = 8 plokki Overworldis), Y (kõrgus) jääb samaks
        // Math.round(...) ümardab tulemuse lähima täisarvuni, sest plokkide koordinaadid on täisarvud
        const netherX1 = Math.round(x1 / 8);
        const netherZ1 = Math.round(z1 / 8);
        const netherX2 = Math.round(x2 / 8);
        const netherZ2 = Math.round(z2 / 8);

        // 4. Arvutame 3D vahemaa Netheris samamoodi ruutjuure abil
        const deltaNetherX = netherX2 - netherX1;
        const deltaNetherZ = netherZ2 - netherZ1;
        const netherKaugus = Math.sqrt(deltaNetherX * deltaNetherX + deltaY * deltaY + deltaNetherZ * deltaNetherZ);

        // 5. Arvutame, mitu plokki teekond läbi Netheri minnes lühemaks muutub (ümardatuna täisarvuks)
        const saastetudPlokid = Math.round(overworldKaugus - netherKaugus);

        // 6. Kuvame arvutatud tulemused veebilehel (muudame HTML-i sisu)
        // .toFixed(1) jätab komakohaga arvule alles täpselt ühe koha pärast koma (nt 12.3)
        // .innerHTML lubab teksti sisse panna ka HTML-silte (nt <strong> paksuks kirjaks)
        document.getElementById("overworldKaugus").innerHTML = "<strong>" + overworldKaugus.toFixed(1) + "</strong> plokki";
        document.getElementById("netherKaugus").innerHTML = "<strong>" + netherKaugus.toFixed(1) + "</strong> plokki";
        
        // .innerText asendab elemendi sees oleva tavalise teksti uue lausega
        document.getElementById("netherA").innerText = "Alguskoha Nether portaal: X: " + netherX1 + ", Y: " + y1 + ", Z: " + netherZ1;
        document.getElementById("netherB").innerText = "Sihtkoha Nether portaal: X: " + netherX2 + ", Y: " + y2 + ", Z: " + netherZ2;
        
        document.getElementById("kokkuhoidTekst").innerText = "Liikudes läbi Netheri, muutub Sinu teekond " + saastetudPlokid + " plokki lühemaks!";
    });
});

// Kood valmis koostöös Kevin Reinberg ja Google Gemini 
