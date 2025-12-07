// data.js

const aikidoData = [
    {
        kyu: "6. kyu",
        objectives: [
            "Ryhdikäs asento.",
            "Tunnistaa migi/hidari hanmin ja perus taisabakit (tenkan, irimitenkan).",
            "Pystyy tekemään mae- ja ushiro-ukemit polviltaan ja seisaaltaan.",
            "Tunnistaa omoten ja uran eron.",
            "Tuntee dojokäytöksen ja graduointietiketin.",
            "Pystyy näyttämään tekniikan muodollisesti (kata) ilman mallisuoritusta."
        ],
        techniques: [
             {
                name: "Aihanmi",
                level: "hanmi eli asento",
                description: "Ai-hanmi -asennossa uken ja nagen oikea/oikea tai vasen/vasen jalka on edessä.",
                youtubeId: "i6jLritlzww", // lisää tähän videon ID
                start: 0,      // aloitusaika sekunteina
                end: 10         // lopetusaika sekunteina
            },
             {
                name: "Katatedori",
                level: "dori eli tarttumakohta",
                description: "dori on se kohta, josta uke ottaa kiinni nagesta. Katate tarkoittaa rannetta.",
                youtubeId: "i6jLritlzww", // lisää tähän videon ID
                start: 0,      // aloitusaika sekunteina
                end: 10         // lopetusaika sekunteina
            },
            
             {
                name: "Tenkan",
                level: "taisabaki",
                description: "käännähtäminen etummaisen jalan ympäri. Käännös tehdään selkäpuolelta. Lopputuloksena tulosuunta vaihtuu.",
                youtubeId: "H7wIYPObmLY", // lisää tähän videon ID
                start: 19,      // aloitusaika sekunteina
                end: 34         // lopetusaika sekunteina
            },
                 {
                name: "Taino-Tenkan-ho",
                description: "Muuten kuin tenkan, mutta uken kanssa. Uke ottaa kiinni ranteesta. Tehdään tenkan, jolloin siirrytään uken taakse/viereen selkäpuolelle. Uke joustaa polvistaan eli menee kyykkyyn.",
                youtubeId: "H7wIYPObmLY", // lisää tähän videon ID
                start: 108,      // aloitusaika sekunteina
                end: 122         // lopetusaika sekunteina
            },
              {
                name: "Irimi Tenkan",
                level: "taisabaki",
                description: "kuin Tenkan, mutta liike lähtee taaemmalta jalalta. Liike on siis yhden askeleen pidempi kuin tenkan. Lopputuloksena menosuunta kääntyy kuten tenkanissakin.",
                youtubeId: "H7wIYPObmLY", // lisää tähän videon ID
                start: 129,      // aloitusaika sekunteina
                end: 139         // lopetusaika sekunteina
            },
            {
                name: "Ikkyo omote",
                level: "tachiwaza",
                attacks: ["aihanmi katatedori"],
                description: "Uke tarttuu nagen etummaisen käden ranteeseen. Huomaa ao videossa kuinka nage kääntää (tarjoaa) ranteensa kyynärvarren 'selkäpuoli' ylöspäin. Nage kohottaa etummaisen kätensä ylös ja tarttuu takakädellä uken kyynärpäähän. Nage astuu etummaisella jalalla eteenpäin uken etupuolelle ja vie uken maihin.  ",
                youtubeId: "i6jLritlzww", // lisää tähän videon ID
                start: 0,      // aloitusaika sekunteina
                end: 10         // lopetusaika sekunteina
            },
             {
                name: "Ikkyo ura",
                level: "tachiwaza",
                attacks: ["aihanmi katatedori"],
                description: "Muuten sama kuin omote, mutta nagen askeleet uken taakse 'irimi tenkanilla'. Uke tarttuu nagen etummaisen käden ranteeseen. Nage kohottaa etummaisen kätensä ylös ja tarttuu takakädellä uken kyynärpäähän. Irimi tenkanin aikana nage pitää kädet aika suorina, jolloin uke pyörähtää komeassa kaaressa.",
                youtubeId: "i6jLritlzww", // lisää tähän videon ID
                start: 10,      // aloitusaika sekunteina
                end: 19         // lopetusaika sekunteina
            },
            {
                name: "Shihonage omote",
                level: "tachiwaza",
                attacks: ["aihanmi katatedori"],
                description: "Huomaa ao videossa kuinka nage kääntää (tarjoaa) ranteensa kyynärvarren 'selkäpuoli' alaspäin. Ja heti uken tartuttua, nage kääntää ranteen toisinpäin ja tuo toisen käden avuksi pitämään uken kättä paikoillaan. Sitten pyörähdetään uken toiselle puolelle tenkan(?) ja kädet pidetään lähellä nagen päätä. Uken käden menevät tavallaan solmuun, jolloin hän joutuu kaatumaan selkä edellä.",
                youtubeId: "YLQkwJ5-Z5k",
                start: 0,
                end: 10
            },
             {
                name: "Shihonage ura",
                level: "tachiwaza",
                attacks: ["aihanmi katatedori"],
                description: "Muuten sama kuin omotekin, mutta se käännös tehdään uken selkäpuolelle. Tässä tehdään selkeämmin tenkan?",
                youtubeId: "-ymCu4OrOIA",
                start: 0,
                end: 8
            },
            {
                name: "Iriminage omote",
                level: "tachiwaza",
                attacks: ["aihanmi katatedori"],
                description: "Hyvin samanlainen alku (kyynärvarsi/ ranne tarjotaan kämmenpuoli ylöspäin Ukelle) kuin shihonagessa. Nage tekee  irimi tenkan -askelluksen. Pyörähdys on myös samantyylinen kuin ikkyon ura, mutta liike keskeytetään/ uke pysäytetään kasvoihin osuvalla käsivarrella ja kaadetaan siitä selälleen.",
                youtubeId: "WRBlpx3aneY",
                start: 0,
                end: 9
            },
             {
                name: "Iriminage ura",
                level: "tachiwaza",
                attacks: ["aihanmi katatedori"],
                description: "Sisäänmeno ja ukelle selän taakse vienti aihanmi katatedorista. Liikeradan tulee olla selkeä ja rauhallinen.",
                youtubeId: "YNiKXvvenGY",
                start: 0,
                end: 4
            },
            {
                name: "Kokyuho",
                level: "suwariwaza",
                attacks: ["ryotedori"],
                description: "Istuen tehtävä kokyuho ryotedorista. Nage tarjoaa kyynärvartensa kämmenpuoli ylöspäin ukelle. Uke tarttuu molemmilla käsillä. Nage kääntää kätensä (kämmenet ja sormet ylöspäin) kohti ukea, ja samalla nostaa käsivarsia ylöspäin ja nojaa torsoaan kohti ukea. Uke nousee ja menettää tasapainon, jolloin uke on helppo heilauttaa oikealle tai vasemmalle. Nage siirtyy loppuasentoon shikkolla(?).",
                youtubeId: "ZjuzXGE6HKc",
                start: 0,
                end: 0
            }
        ]
    },
    {
        kyu: "5. kyu",
        objectives: [
            "Kehon rentous tekniikoissa.",
            "Tegatanan käyttö sekä shomen- ja yokomen uchi -lyönnit ja niiden vastaanotto.",
            "Ikkyo-undo: polvien ja lantion käyttö, käsien ojentaminen.",
            "Shikko eteen ja taakse.",
            "Tekniikoiden suoritus ilman toistuvia uudelleenyrityksiä, alustava käsitys etäisyydestä."
        ],
        techniques: [
            {
                name: "Gyakuhanmi",
                description: "hanmi on asento. Gyaku-hanmi -asennossa uke ja nage ovat kuin pelikuva.",
                youtubeId: "i6jLritlzww", // lisää tähän videon ID
                start: 0,      // aloitusaika sekunteina
                end: 10         // lopetusaika sekunteina
            },
             {
                name: "Katatedori",
                description: "dori on se kohta, josta uke ottaa kiinni nagesta. Katate tarkoittaa rannetta.",
                youtubeId: "i6jLritlzww", // lisää tähän videon ID
                start: 0,      // aloitusaika sekunteina
                end: 10         // lopetusaika sekunteina
            },
            
            
            {
                name: "Ikkyo",
                level: "tachiwaza",
                attacks: ["shomen uchi", "katatedori"],
                description: "Ikkyo seisten shomen uchista ja katatedorista. Eri hyökkäykset, mutta sama peruslinja ja kontrolli kyynärpäästä.",
                youtubeId: "",
                start: 0,
                end: 0
            },
            {
                name: "Shihonage",
                level: "tachiwaza",
                attacks: ["katatedori"],
                description: "Shihonage katatedorista. Kuljetus ja leikkaava liike neljään suuntaan.",
                youtubeId: "",
                start: 0,
                end: 0
            },
            {
                name: "Iriminage",
                level: "tachiwaza",
                attacks: ["shomen uchi"],
                description: "Iriminage shomen uchista. Sisäänmeno, pään hallinta ja tasapainon vienti.",
                youtubeId: "3yBiHwfbOSk",
                start: 0,
                end: 0
            },
            {
                name: "Kokyuho",
                level: "suwariwaza",
                attacks: ["ryotedori"],
                description: "Istuen tehtävä kokyuho ryotedorista, jatkaen 6. kyun perustaa hieman vapaammalla liikkeellä.",
                youtubeId: "",
                start: 0,
                end: 0
            }
        ]
    },
    {
        kyu: "4. kyu",
        objectives: [
            "Sisäänmenot ulko- ja sisäpuolelle (shomen / yokomen uchi), vastaanotto ja sijoittuminen.",
            "Lukkotekniikoiden muoto selkeä, lukkojen erot tunnistetaan.",
            "Tilan hallinta lyhyeltä etäisyydeltä (katadori).",
            "Yhtenäinen tekniikoiden suoritus, etäisyys alkaa näkyä suorituksissa.",
            "Omoten ja uran ero ymmärretään ja pystytään näyttämään tekniikoissa."
        ],
        techniques: [
            {
                name: "Ikkyo",
                level: "tachiwaza",
                attacks: ["shomen uchi", "katadori"],
                description: "Ikkyo shomen uchista ja katadorista. Eri sisäänmenot, mutta sama kontrollilinja kyynärvarteen ja olkapäähän.",
                youtubeId: "",
                start: 0,
                end: 0
            },
            {
                name: "Nikyo",
                level: "tachiwaza",
                attacks: ["shomen uchi", "katadori"],
                description: "Nikyo-rannelukko samoista hyökkäyksistä kuin ikkyo. Erityinen huomio rannelinjan kääntöön ja ukemin turvallisuuteen.",
                youtubeId: "",
                start: 0,
                end: 0
            },
            {
                name: "Shihonage",
                level: "tachiwaza",
                attacks: ["yokomen uchi"],
                description: "Shihonage yokomen uchista. Sisäänmeno ja käännös siten, että hyökkäys neutraloidaan heti alussa.",
                youtubeId: "",
                start: 0,
                end: 0
            },
            {
                name: "Iriminage",
                level: "tachiwaza",
                attacks: ["shomen uchi"],
                description: "Iriminage shomen uchista 4. kyu -tasolla johdonmukaisella liikkeellä ja hyvä etäisyys huomioiden.",
                youtubeId: "",
                start: 0,
                end: 0
            },
            {
                name: "Kokyuho",
                level: "suwariwaza",
                attacks: ["ryotedori"],
                description: "Istuen kokyuho ryotedorista, jatkaen hengityksen ja lantion yhteistyön kehittämistä.",
                youtubeId: "",
                start: 0,
                end: 0
            }
        ]
    }
];
