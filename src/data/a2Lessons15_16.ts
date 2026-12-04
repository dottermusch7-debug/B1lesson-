import { ChapterUnit } from "../types/curriculum";

export const A2_LESSONS: ChapterUnit[] = [
  {
    id: "lektion-15",
    kind: "chapter",
    numberLabel: "15",
    title: "Ämter und Behörden",
    page: 89,
    subtitle:
      "Communicating with public offices, completing forms, appointments, permits, and formal correspondence in Germany",
    cefrLevel: "A2",
    teachingHours: "8–10 teaching hours",
    vocabScope: "80–100 words & expressions",
    canDoGoals: [
      "Ask for information politely at public offices (Bürgeramt, Ausländerbehörde).",
      "Understand and complete official forms and registration documents.",
      "Make, confirm, and reschedule administrative appointments.",
      "Explain personal situations, request certificates, and write simple formal emails.",
    ],
    grammarTopics: [
      {
        id: "l15-g1",
        title: "Modalverben & höfliche Bitten (Formelle Kommunikation)",
        summary:
          "At German government offices, polite modal verbs and Konjunktiv II ('Könnten Sie…', 'Ich möchte…', 'Ich hätte gern…') soften requests while 'müssen' and 'dürfen' express official rules and requirements. Keep the conjugated modal verb in Position 2 and send the second verb (infinitive) to the very end.",
        ruleFormula:
          "Höfliche Frage: Könnten / Würden Sie + ... + Infinitiv? | Aussage: Sie müssen + ... + Infinitiv.",
        patterns: [
          {
            id: "l15-p1",
            label: "Höfliche Bitte (Könnten Sie...)",
            english: "Could you please check my registration form?",
            fullSentence: "Könnten Sie bitte mein Anmeldeformular prüfen?",
            tokens: [
              { text: "Könnten", role: "VERB", note: "Konjunktiv II (Pos. 1)" },
              { text: "Sie", role: "SUBJ", note: "Formelle Anrede" },
              { text: "bitte", role: "PREP", note: "Höflichkeitspartikel" },
              { text: "mein Anmeldeformular", role: "OBJ", note: "Akkusativ" },
              { text: "prüfen?", role: "END", note: "Infinitiv am Ende" },
            ],
          },
          {
            id: "l15-p2",
            label: "Pflicht / Vorschrift (müssen)",
            english: "You have to bring your passport and rental confirmation.",
            fullSentence:
              "Sie müssen Ihren Reisepass und die Wohnungsgeberbestätigung mitbringen.",
            tokens: [
              { text: "Sie", role: "SUBJ", note: "Nominativ" },
              { text: "müssen", role: "VERB", note: "Modalverb (Pos. 2)" },
              {
                text: "Ihren Reisepass und die Wohnungsgeberbestätigung",
                role: "OBJ",
                note: "Akkusativobjekt",
              },
              { text: "mitbringen.", role: "END", note: "Trennbares Verb (Infinitiv)" },
            ],
          },
          {
            id: "l15-p3",
            label: "Wunsch am Schalter (Ich hätte gern / möchte)",
            english: "I would like to apply for a registration certificate.",
            fullSentence: "Ich möchte gern eine Meldebescheinigung beantragen.",
            tokens: [
              { text: "Ich", role: "SUBJ", note: "Nominativ" },
              { text: "möchte", role: "VERB", note: "Modalverb (Pos. 2)" },
              { text: "gern eine Meldebescheinigung", role: "OBJ", note: "Akkusativ" },
              { text: "beantragen.", role: "END", note: "Infinitiv am Ende" },
            ],
          },
        ],
        table: {
          caption: "Formelle Fragen & Modalverben im Amt",
          headers: ["Funktion", "Struktur", "Beispiel im Bürgeramt"],
          rows: [
            ["Höfliche Bitte", "Könnten Sie bitte + Infinitiv?", "Könnten Sie mir das Formular erklären?"],
            ["Dokument erbitten", "Ich hätte gern + Akkusativ", "Ich hätte gern eine neue Wartenummer."],
            ["Absicht äußern", "Ich möchte + ... + Infinitiv", "Ich möchte meinen Wohnsitz anmelden."],
            ["Regel / Pflicht", "Man muss / Sie müssen + Infinitiv", "Man muss vorher einen Termin buchen."],
            ["Erlaubnis", "Man darf + ... + Infinitiv", "Hier darf man nicht fotografieren."],
          ],
        },
        tip: "Always address government employees with 'Sie' and capitalized 'Sie / Ihr / Ihnen' in formal emails.",
      },
      {
        id: "l15-g2",
        title: "Passiv (Grundlagen) & Infinitivkonstruktionen mit „zu“ / „um … zu“",
        summary:
          "Official signs, letters, and procedures often use the basic passive voice ('werden + Partizip II') because the procedure itself matters more than who performs it. Use 'zu + Infinitiv' or 'um ... zu + Infinitiv' to state requirements and purposes cleanly.",
        ruleFormula:
          "Passiv: Subjekt + wird / werden + Partizip II | Zweck: ..., um + ... + zu + Infinitiv",
        patterns: [
          {
            id: "l15-p4",
            label: "Passiv Präsens im Amt",
            english: "The application is processed within two weeks.",
            fullSentence: "Der Antrag wird innerhalb von zwei Wochen bearbeitet.",
            tokens: [
              { text: "Der Antrag", role: "SUBJ", note: "Thema / Sache" },
              { text: "wird", role: "VERB", note: "werden (Präsens)" },
              { text: "innerhalb von zwei Wochen", role: "PREP", note: "Zeitrahmen" },
              { text: "bearbeitet.", role: "END", note: "Partizip II am Ende" },
            ],
          },
          {
            id: "l15-p5",
            label: "Passiv mit Modalverb",
            english: "The form must be signed at the bottom.",
            fullSentence: "Das Formular muss unten unterschrieben werden.",
            tokens: [
              { text: "Das Formular", role: "SUBJ", note: "Nominativ" },
              { text: "muss", role: "VERB", note: "Modalverb (Pos. 2)" },
              { text: "unten", role: "PREP", note: "Ort" },
              { text: "unterschrieben", role: "OBJ", note: "Partizip II" },
              { text: "werden.", role: "END", note: "Infinitiv 'werden'" },
            ],
          },
          {
            id: "l15-p6",
            label: "Infinitivsatz mit 'um ... zu' & 'zu'",
            english: "It is necessary to bring all original documents in order to extend the permit.",
            fullSentence:
              "Es ist nötig, alle Originale mitzubringen, um den Aufenthaltstitel zu verlängern.",
            tokens: [
              { text: "Es ist nötig,", role: "SUBJ", note: "Hauptsatz" },
              { text: "alle Originale mitzubringen,", role: "OBJ", note: "Präfix + zu + Verb" },
              { text: "um", role: "KONJ", note: "Zweck (um ... zu)" },
              { text: "den Aufenthaltstitel", role: "OBJ", note: "Akkusativ" },
              { text: "zu verlängern.", role: "END", note: "zu + Infinitiv" },
            ],
          },
        ],
        table: {
          caption: "Passiv & Infinitivsätze in Behördenschreiben",
          headers: ["Typ", "Muster", "Beispiel"],
          rows: [
            ["Passiv (Sg.)", "wird + Partizip II", "Der Ausweis wird per Post geschickt."],
            ["Passiv (Pl.)", "werden + Partizip II", "Alle Kopien werden im Amt geprüft."],
            ["Passiv + Modal", "muss + Partizip II + werden", "Die Gebühr muss sofort bezahlt werden."],
            ["Infinitiv mit zu", "Es ist wichtig, ... zu + Inf.", "Es ist wichtig, pünktlich zu erscheinen."],
            ["Zweck (um...zu)", "um + ... + zu + Infinitiv", "Ich rufe an, um einen Termin zu vereinbaren."],
          ],
        },
        tip: "In separable verbs like 'mitbringen' or 'ausfüllen', 'zu' goes in the middle: 'mitzubringen', 'auszufüllen'.",
      },
      {
        id: "l15-g3",
        title: "Nebensätze (weil, dass, wenn), Relativsätze & Dativ/Akkusativ",
        summary:
          "When explaining your situation at an office, 'weil' (reason), 'dass' (information/statement), and 'wenn' (condition) move the conjugated verb to the end of the clause. Basic relative clauses ('der, die, das, den') specify which document or office you mean, while prepositions govern Dative or Accusative.",
        ruleFormula:
          "..., weil / dass / wenn + Subjekt + ... + Verb (Ende) | Nomen, der/die/das/den ... Verb.",
        patterns: [
          {
            id: "l15-p7",
            label: "Nebensatz mit 'weil' & 'dass'",
            english: "I need a confirmation because my employer says that it is urgent.",
            fullSentence:
              "Ich brauche eine Bestätigung, weil mein Arbeitgeber sagt, dass es dringend ist.",
            tokens: [
              { text: "Ich brauche eine Bestätigung,", role: "SUBJ", note: "Hauptsatz" },
              { text: "weil", role: "KONJ", note: "Grund" },
              { text: "mein Arbeitgeber sagt,", role: "OBJ", note: "Verb am Ende" },
              { text: "dass", role: "KONJ", note: "Aussage" },
              { text: "es dringend ist.", role: "END", note: "Verb am Ende" },
            ],
          },
          {
            id: "l15-p8",
            label: "Basis-Relativsatz & Dativ/Akkusativ",
            english: "The certificate that I need is issued at Counter 4.",
            fullSentence:
              "Die Bescheinigung, die ich für meinen Antrag brauche, bekomme ich am Schalter 4.",
            tokens: [
              { text: "Die Bescheinigung,", role: "SUBJ", note: "Feminin" },
              { text: "die", role: "KONJ", note: "Relativpronomen (Akk. Fem.)" },
              { text: "ich für meinen Antrag", role: "PREP", note: "für + Akkusativ" },
              { text: "brauche,", role: "END", note: "Relativsatz-Verb" },
              { text: "bekomme ich am Schalter 4.", role: "VERB", note: "an + dem (Dativ)" },
            ],
          },
        ],
        table: {
          caption: "Präpositionen & Fälle im Behördenalltag",
          headers: ["Präposition / Verb", "Kasus", "Beispiel"],
          rows: [
            ["bei / mit / zu / nach", "Dativ", "Ich gehe mit meinem Pass zum Bürgeramt."],
            ["für / ohne / gegen", "Akkusativ", "Für die Anmeldung brauche ich das Formular."],
            ["an dem (= am) / in dem (= im)", "Dativ (Wo?)", "Warten Sie bitte im Wartebereich."],
            ["Relativpronomen (Nom./Akk.)", "der / die / das / den", "Der Herr, der dort sitzt, hilft Ihnen."],
          ],
        },
        tip: "For formal letters and emails, remember the standard closing: 'Mit freundlichen Grüßen' (with NO comma after it in German!).",
      },
    ],
    vocabCategories: [
      {
        id: "l15-v1",
        title: "Ämter, Behörden & Personen",
        items: [
          { id: "v15-1", german: "das Bürgeramt / das Rathaus", pluralOrForm: "die Bürgerämter", english: "citizens' registration office / town hall", example: "Ich muss morgen früh zum Bürgeramt gehen." },
          { id: "v15-2", german: "die Ausländerbehörde", pluralOrForm: "die Ausländerbehörden", english: "immigration authority", example: "Bei der Ausländerbehörde verlängere ich meinen Titel." },
          { id: "v15-3", german: "das Einwohnermeldeamt", pluralOrForm: "—", english: "residents' registration office", example: "Nach dem Umzug geht man zum Einwohnermeldeamt." },
          { id: "v15-4", german: "das Standesamt", pluralOrForm: "die Standesämter", english: "registry office (births, marriages)", example: "Die Geburtsurkunde bekommt man beim Standesamt." },
          { id: "v15-5", german: "die Sachbearbeiterin / der Sachbearbeiter", pluralOrForm: "die -innen / -", english: "caseworker / clerk", example: "Die Sachbearbeiterin prüft meine Unterlagen." },
          { id: "v15-6", german: "der Schalter / die Auskunft", pluralOrForm: "die Schalter", english: "counter / information desk", example: "Bitte melden Sie sich an Schalter drei." },
        ],
      },
      {
        id: "l15-v2",
        title: "Dokumente, Ausweise & Formulare",
        items: [
          { id: "v15-7", german: "der Personalausweis", pluralOrForm: "die Personalausweise", english: "national identity card", example: "Haben Sie Ihren Personalausweis dabei?" },
          { id: "v15-8", german: "der Reisepass", pluralOrForm: "die Reisepässe", english: "passport", example: "Mein Reisepass ist noch fünf Jahre gültig." },
          { id: "v15-9", german: "der Aufenthaltstitel", pluralOrForm: "die Aufenthaltstitel", english: "residence permit", example: "Ich möchte meinen Aufenthaltstitel verlängern." },
          { id: "v15-10", german: "die Meldebescheinigung", pluralOrForm: "die -en", english: "certificate of residence registration", example: "Die Bank verlangt eine aktuelle Meldebescheinigung." },
          { id: "v15-11", german: "die Wohnungsgeberbestätigung", pluralOrForm: "die -en", english: "landlord's confirmation of residence", example: "Der Vermieter füllt die Wohnungsgeberbestätigung aus." },
          { id: "v15-12", german: "das Formular / der Antrag", pluralOrForm: "die Formulare / Anträge", english: "form / official application", example: "Bitte füllen Sie dieses Formular in Druckschrift aus." },
          { id: "v15-13", german: "die Geburtsurkunde", pluralOrForm: "die -n", english: "birth certificate", example: "Wir brauchen eine beglaubigte Kopie der Geburtsurkunde." },
          { id: "v15-14", german: "die Unterschrift", pluralOrForm: "die Unterschriften", english: "signature", example: "Unten rechts fehlt noch Ihre Unterschrift." },
        ],
      },
      {
        id: "l15-v3",
        title: "Termine, Verfahren & Verben",
        items: [
          { id: "v15-15", german: "einen Termin vereinbaren / absagen", pluralOrForm: "vereinbart / abgesagt", english: "to make / cancel an appointment", example: "Ich möchte telefonisch einen Termin vereinbaren." },
          { id: "v15-16", german: "sich anmelden / sich ummelden", pluralOrForm: "meldet sich an", english: "to register / change registered address", example: "In Deutschland muss man sich innerhalb von 14 Tagen anmelden." },
          { id: "v15-17", german: "ein Formular ausfüllen", pluralOrForm: "füllt aus / ausgefüllt", english: "to fill out a form", example: "Könnten Sie mir helfen, den Antrag auszufüllen?" },
          { id: "v15-18", german: "Unterlagen einreichen / vorlegen", pluralOrForm: "reicht ein / legt vor", english: "to submit / present documents", example: "Alle Zeugnisse müssen im Original vorgelegt werden." },
          { id: "v15-19", german: "die Gebühr / gebührenfrei", pluralOrForm: "die Gebühren", english: "official fee / free of charge", example: "Die Bearbeitungsgebühr beträgt zwanzig Euro." },
          { id: "v15-20", german: "die Sprechzeiten / die Wartenummer", pluralOrForm: "— / die -n", english: "office hours / queue ticket number", example: "Bitte ziehen Sie am Automaten eine Wartenummer." },
          { id: "v15-21", german: "beglaubigen / übersetzen lassen", pluralOrForm: "beglaubigt", english: "to certify / have translated", example: "Die Urkunde muss amtlich beglaubigt werden." },
          { id: "v15-22", german: "der Bescheid / die Frist", pluralOrForm: "die Bescheide / Fristen", english: "official decision notice / deadline", example: "Bitte beachten Sie die Frist von vier Wochen." },
        ],
      },
    ],
    audioSection: {
      title: "Anmeldung beim Bürgeramt",
      setting:
        "Herr Al-Mansoor has an appointment at the local Bürgeramt to register his new apartment and ask about his residence permit.",
      turns: [
        {
          id: "l15-t1",
          speaker: "Sachbearbeiterin",
          voiceName: "Kore",
          german:
            "Guten Tag, nehmen Sie bitte Platz! Womit kann ich Ihnen heute helfen?",
          english:
            "Good day, please have a seat! How can I help you today?",
        },
        {
          id: "l15-t2",
          speaker: "Herr Al-Mansoor",
          voiceName: "Puck",
          german:
            "Guten Tag. Ich bin letzte Woche umgezogen und möchte meinen neuen Wohnsitz anmelden. Hier ist mein Reisepass und die Wohnungsgeberbestätigung.",
          english:
            "Good day. I moved last week and would like to register my new address. Here is my passport and the landlord's confirmation.",
        },
        {
          id: "l15-t3",
          speaker: "Sachbearbeiterin",
          voiceName: "Kore",
          german:
            "Vielen Dank, das ist alles vollständig. Das Formular muss hier unten noch unterschrieben werden. Brauchen Sie auch eine Meldebescheinigung für Ihre Bank?",
          english:
            "Thank you, everything is complete. The form still needs to be signed at the bottom here. Do you also need a registration certificate for your bank?",
        },
        {
          id: "l15-t4",
          speaker: "Herr Al-Mansoor",
          voiceName: "Puck",
          german:
            "Ja, bitte! Könnten Sie mir außerdem sagen, wann mein neuer Aufenthaltstitel abgeholt werden kann?",
          english:
            "Yes, please! Could you also tell me when my new residence permit can be picked up?",
        },
        {
          id: "l15-t5",
          speaker: "Sachbearbeiterin",
          voiceName: "Kore",
          german:
            "Sobald Ihre Karte fertig ist, wird Ihnen ein Brief geschickt. Wenn Sie Fragen haben, können Sie uns gern eine E-Mail schreiben.",
          english:
            "As soon as your card is ready, a letter will be sent to you. If you have questions, you are welcome to write us an email.",
        },
      ],
      keyPhrases: [
        {
          id: "l15-kp1",
          german: "Ich möchte meinen Wohnsitz anmelden.",
          english: "I would like to register my place of residence.",
          grammarNote: "Modalverb 'möchte' + Infinitiv am Ende",
        },
        {
          id: "l15-kp2",
          german: "Welche Unterlagen muss ich zum Termin mitbringen?",
          english: "Which documents do I have to bring to the appointment?",
          grammarNote: "müssen + zu + Dativ + mitbringen",
        },
        {
          id: "l15-kp3",
          german: "Könnten Sie mir bitte beim Ausfüllen helfen?",
          english: "Could you please help me fill this out?",
          grammarNote: "Konjunktiv II + Dativ ('mir')",
        },
        {
          id: "l15-kp4",
          german: "Der Antrag wird innerhalb von zehn Tagen bearbeitet.",
          english: "The application is processed within ten days.",
          grammarNote: "Passiv Präsens: wird + bearbeitet",
        },
      ],
    },
    fillBlanks: [
      {
        id: "l15-fb1",
        promptBefore: "",
        promptAfter: "Sie mir bitte sagen, wo Schalter 5 ist?",
        englishHint: "Could you please tell me where Counter 5 is?",
        options: ["Könnten", "Müssen", "Dürfen", "Werden"],
        correctAnswer: "Könnten",
        explanation: "Polite formal requests at an office start with Konjunktiv II: 'Könnten Sie bitte...?'",
        fullSentence: "Könnten Sie mir bitte sagen, wo Schalter 5 ist?",
      },
      {
        id: "l15-fb2",
        promptBefore: "Für die Anmeldung",
        promptAfter: "man einen gültigen Reisepass vorlegen.",
        englishHint: "For registration, one must present a valid passport.",
        options: ["muss", "darf", "möchte", "wird"],
        correctAnswer: "muss",
        explanation: "'müssen' expresses a legal/administrative requirement ('man muss').",
        fullSentence: "Für die Anmeldung muss man einen gültigen Reisepass vorlegen.",
      },
      {
        id: "l15-fb3",
        promptBefore: "Die Dokumente",
        promptAfter: "heute noch von der Behörde geprüft.",
        englishHint: "The documents are still being checked by the authority today.",
        options: ["werden", "wird", "wurde", "sind"],
        correctAnswer: "werden",
        explanation: "Plural subject 'Die Dokumente' in present passive requires 'werden' + Partizip II.",
        fullSentence: "Die Dokumente werden heute noch von der Behörde geprüft.",
      },
      {
        id: "l15-fb4",
        promptBefore: "Ich bin heute hier,",
        promptAfter: "meinen neuen Personalausweis abzuholen.",
        englishHint: "I am here today in order to pick up my new ID card.",
        options: ["um", "damit", "weil", "dass"],
        correctAnswer: "um",
        explanation: "Same subject ('ich') + 'abzuholen' (zu + infinitive) expresses purpose with 'um'.",
        fullSentence: "Ich bin heute hier, um meinen neuen Personalausweis abzuholen.",
      },
      {
        id: "l15-fb5",
        promptBefore: "Das Formular,",
        promptAfter: "auf dem Tisch liegt, müssen Sie zuerst ausfüllen.",
        englishHint: "You must fill out the form that is lying on the table first.",
        options: ["das", "der", "die", "den"],
        correctAnswer: "das",
        explanation: "'das Formular' is neuter, and inside the relative clause it is the Nominative subject → 'das'.",
        fullSentence: "Das Formular, das auf dem Tisch liegt, müssen Sie zuerst ausfüllen.",
      },
      {
        id: "l15-fb6",
        promptBefore: "Ich brauche einen schnellen Termin,",
        promptAfter: "mein Vertrag nächste Woche beginnt.",
        englishHint: "I need a quick appointment because my contract starts next week.",
        options: ["weil", "denn", "um", "ob"],
        correctAnswer: "weil",
        explanation: "The verb 'beginnt' is at the very end of the clause, so use subordinate conjunction 'weil'.",
        fullSentence: "Ich brauche einen schnellen Termin, weil mein Vertrag nächste Woche beginnt.",
      },
    ],
    sentenceBuilders: [
      {
        id: "l15-sb1",
        instruction: "Form a polite appointment request.",
        englishMeaning: "I would like to make an appointment for Tuesday.",
        targetWords: ["Ich", "möchte", "gern", "einen", "Termin", "für", "Dienstag", "vereinbaren."],
        distractorWords: ["vereinbart", "dem"],
        grammarHint: "'möchte' stands in Position 2, and the infinitive 'vereinbaren' goes to the very end.",
      },
      {
        id: "l15-sb2",
        instruction: "Build a passive notice sentence with a modal verb.",
        englishMeaning: "The registration form must be signed at the bottom.",
        targetWords: ["Das", "Formular", "muss", "unten", "unterschrieben", "werden."],
        distractorWords: ["wird", "unterschreiben"],
        grammarHint: "Modal passive order: Subjekt + muss + Adverb + Partizip II + werden.",
      },
      {
        id: "l15-sb3",
        instruction: "Explain your visit using 'um ... zu' with a separable verb.",
        englishMeaning: "I am calling in order to hand in the certificate.",
        targetWords: ["Ich", "rufe", "an,", "um", "die", "Urkunde", "einzureichen."],
        distractorWords: ["zu einreichen", "damit"],
        grammarHint: "Put 'zu' between 'ein-' and 'reichen' → 'einzureichen'.",
      },
    ],
    listeningDrill: {
      title: "Automatische Ansage: Bürgeramt Mitte",
      speakerStyle: "Clear official telephone hotline announcement in standard German",
      spokenText:
        "Herzlich willkommen beim Bürgeramt Mitte. Unsere Sprechzeiten sind montags bis freitags von acht bis sechzehn Uhr. Bitte beachten Sie, dass für eine Anmeldung oder einen neuen Reisepass vorher online ein Termin gebucht werden muss. Bringen Sie Ihren Ausweis und alle Formulare im Original mit.",
      transcriptEnglish:
        "Welcome to the Bürgeramt Mitte. Our office hours are Mondays to Fridays from 8 a.m. to 4 p.m. Please note that for a registration or a new passport an appointment must be booked online in advance. Bring your ID and all forms in the original.",
      questions: [
        {
          id: "l15-lq1",
          question: "Wie muss man für eine Anmeldung einen Termin bekommen?",
          options: [
            "Vorher online buchen",
            "Einfach ohne Termin kommen",
            "Einen Brief per Post schicken",
          ],
          correctAnswer: "Vorher online buchen",
          explanation: "The announcement states: 'dass ... vorher online ein Termin gebucht werden muss.'",
        },
        {
          id: "l15-lq2",
          question: "In welcher Form sollen die Formulare mitgebracht werden?",
          options: ["Im Original", "Nur als Foto auf dem Handy", "Gar nicht"],
          correctAnswer: "Im Original",
          explanation: "At the end: 'Bringen Sie Ihren Ausweis und alle Formulare im Original mit.'",
        },
      ],
    },
    practicalLab: {
      title: "Formular & Formelle E-Mail-Praxis",
      description:
        "Complete the formal email requesting an appointment at the Bürgeramt using accurate administrative German.",
      documentHeading: "Betreff: Terminanfrage zur Wohnsitzanmeldung",
      fields: [
        {
          id: "l15-pf1",
          label: "Anrede (Salutation)",
          prompt: "Formal greeting when you don't know the clerk's name:",
          options: [
            "Sehr geehrte Damen und Herren,",
            "Liebe Leute im Amt,",
            "Hallo Sachbearbeiter,",
          ],
          correctAnswer: "Sehr geehrte Damen und Herren,",
          explanation: "'Sehr geehrte Damen und Herren,' is the standard formal German greeting.",
        },
        {
          id: "l15-pf2",
          label: "Anliegen (Purpose)",
          prompt: "State politely why you are writing:",
          options: [
            "ich bin neu nach Berlin gezogen und möchte meinen Wohnsitz anmelden.",
            "ich brauche sofort einen Zettel für Wohnung.",
            "ich anmelden mich gestern für Wohnung.",
          ],
          correctAnswer:
            "ich bin neu nach Berlin gezogen und möchte meinen Wohnsitz anmelden.",
          explanation: "After the salutation comma, start lowercase ('ich...') and use 'möchte + Infinitiv'.",
        },
        {
          id: "l15-pf3",
          label: "Höfliche Frage (Documents & Time)",
          prompt: "Ask politely about documents and available dates:",
          options: [
            "Könnten Sie mir bitte mitteilen, welche Unterlagen ich mitbringen muss?",
            "Sagen Sie mir alle Papiere!",
            "Was mussen ich bringen mit?",
          ],
          correctAnswer:
            "Könnten Sie mir bitte mitteilen, welche Unterlagen ich mitbringen muss?",
          explanation: "'Könnten Sie mir bitte mitteilen, ...' is idiomatic formal German.",
        },
        {
          id: "l15-pf4",
          label: "Grußformel (Sign-off)",
          prompt: "Standard formal closing:",
          options: [
            "Mit freundlichen Grüßen",
            "Bis bald und viele Grüße",
            "Tschüss!",
          ],
          correctAnswer: "Mit freundlichen Grüßen",
          explanation: "Always close formal correspondence with 'Mit freundlichen Grüßen' (no comma).",
        },
      ],
      compiledTemplate:
        "Sehr geehrte Damen und Herren, ich bin neu nach Berlin gezogen und möchte meinen Wohnsitz anmelden. Könnten Sie mir bitte mitteilen, welche Unterlagen ich mitbringen muss? Mit freundlichen Grüßen",
    },
  },
  {
    id: "lektion-16",
    kind: "chapter",
    numberLabel: "16",
    title: "Das feiern wir!",
    page: 94,
    subtitle:
      "Celebrations, festivals, traditions, invitations, wishes, comparing customs, and planning social events",
    cefrLevel: "A2",
    teachingHours: "8–10 teaching hours",
    vocabScope: "80–100 words & expressions",
    canDoGoals: [
      "Talk about holidays, birthdays, festivals, and cultural traditions.",
      "Plan and organize celebrations, food, decorations, and event schedules.",
      "Write invitations, accept or decline politely, and express congratulations.",
      "Compare customs across cultures using comparative forms and subordinate clauses.",
    ],
    grammarTopics: [
      {
        id: "l16-g1",
        title: "Einladungen, Zukunftspläne, Modalverben & Imperativ",
        summary:
          "When planning a party or writing an invitation, combine future time markers + present tense (or 'werden + Infinitiv'), modal verbs for suggestions ('Wollen wir… / Kannst du…?'), and the Imperative ('Komm!', 'Kommt!', 'Kommen Sie!') for friendly calls to action.",
        ruleFormula:
          "Imperativ: du → Stamm (ohne -st) | ihr → Stamm + -t | Sie → Infinitiv + Sie!",
        patterns: [
          {
            id: "l16-p1",
            label: "Zukunft & Einladung",
            english: "Next Saturday we are going to celebrate my birthday in the garden.",
            fullSentence:
              "Nächsten Samstag werden wir meinen Geburtstag im Garten feiern.",
            tokens: [
              { text: "Nächsten Samstag", role: "PREP", note: "Zeitangabe (Zukunft)" },
              { text: "werden", role: "VERB", note: "Futur I (Pos. 2)" },
              { text: "wir", role: "SUBJ", note: "Nominativ" },
              { text: "meinen Geburtstag im Garten", role: "OBJ", note: "Akkusativ + Ort" },
              { text: "feiern.", role: "END", note: "Infinitiv am Ende" },
            ],
          },
          {
            id: "l16-p2",
            label: "Vorschlag (Modalverb)",
            english: "Can you bring a chocolate cake and good music?",
            fullSentence: "Kannst du einen Schokokuchen und gute Musik mitbringen?",
            tokens: [
              { text: "Kannst", role: "VERB", note: "Modalverb (Frage Pos. 1)" },
              { text: "du", role: "SUBJ", note: "Nominativ" },
              { text: "einen Schokokuchen und gute Musik", role: "OBJ", note: "Akkusativ" },
              { text: "mitbringen?", role: "END", note: "Infinitiv am Ende" },
            ],
          },
          {
            id: "l16-p3",
            label: "Imperativ in Einladungen (ihr)",
            english: "Come at 7 p.m. and celebrate with us!",
            fullSentence: "Kommt um 19 Uhr vorbei und feiert mit uns!",
            tokens: [
              { text: "Kommt", role: "VERB", note: "Imperativ (ihr)" },
              { text: "um 19 Uhr", role: "PREP", note: "Uhrzeit" },
              { text: "vorbei", role: "END", note: "Trennbares Präfix" },
              { text: "und feiert", role: "VERB", note: "Imperativ (ihr)" },
              { text: "mit uns!", role: "OBJ", note: "mit + Dativ" },
            ],
          },
        ],
        table: {
          caption: "Imperativformen für Einladungen & Partyplanung",
          headers: ["Verb", "du (1 Freund)", "ihr (mehrere Freunde)", "Sie (formell)"],
          rows: [
            ["kommen", "Komm bitte pünktlich!", "Kommt bitte pünktlich!", "Kommen Sie bitte pünktlich!"],
            ["mitbringen", "Bring gute Laune mit!", "Bringt gute Laune mit!", "Bringen Sie etwas mit!"],
            ["feiern", "Feiere schön!", "Feiert schön!", "Feiern Sie schön!"],
            ["sein", "Sei bitte um 18 Uhr da!", "Seid bitte um 18 Uhr da!", "Seien Sie willkommen!"],
          ],
        },
        tip: "In German, 'du' imperative drops both the pronoun 'du' and the '-st' ending ('du kommst' → 'Komm!'), and 'sein' has irregular imperative forms: 'Sei! / Seid! / Seien Sie!'.",
      },
      {
        id: "l16-g2",
        title: "Komparativ & Nebensätze (Traditionen vergleichen)",
        summary:
          "Compare holidays and customs across countries with 'Komparativ + als' (different) and 'so + Adjektiv + wie' (equal). Use 'wenn', 'weil', and 'dass' to describe when customs happen and why they matter.",
        ruleFormula:
          "Ungleich: Komparativ (-er) + als | Gleich: genauso + Adj. + wie | Nebensatz: ..., wenn / weil + ... + Verb.",
        patterns: [
          {
            id: "l16-p4",
            label: "Kulturvergleich (Komparativ + als)",
            english: "In Spain, New Year's Eve is celebrated much louder than in Germany.",
            fullSentence:
              "In Spanien feiert man Silvester viel lauter als in Deutschland.",
            tokens: [
              { text: "In Spanien", role: "PREP", note: "Ort (Vorfeld)" },
              { text: "feiert", role: "VERB", note: "Position 2" },
              { text: "man Silvester", role: "SUBJ", note: "Subjekt + Objekt" },
              { text: "viel lauter", role: "OBJ", note: "Komparativ (-er)" },
              { text: "als in Deutschland.", role: "KONJ", note: "Vergleich mit 'als'" },
            ],
          },
          {
            id: "l16-p5",
            label: "Bedingung / Zeit (wenn)",
            english: "When we celebrate Nowruz, we decorate a table with seven symbols.",
            fullSentence:
              "Wenn wir Nouruz feiern, decken wir einen Tisch mit sieben Symbolen.",
            tokens: [
              { text: "Wenn", role: "KONJ", note: "Nebensatz (jedes Mal wenn)" },
              { text: "wir Nouruz", role: "SUBJ", note: "Subjekt + Objekt" },
              { text: "feiern,", role: "END", note: "Verb vor dem Komma" },
              { text: "decken", role: "VERB", note: "Hauptsatz-Verb direkt nach Komma!" },
              { text: "wir einen Tisch mit sieben Symbolen.", role: "OBJ", note: "Subjekt + Rest" },
            ],
          },
        ],
        table: {
          caption: "Traditionen vergleichen & beschreiben",
          headers: ["Form", "Struktur", "Beispiel"],
          rows: [
            ["Komparativ", "größer / länger / schöner als", "Das Straßenfest ist größer als letztes Jahr."],
            ["Gleichheit", "genauso festlich wie", "Ostern ist genauso wichtig wie Weihnachten."],
            ["Unregelmäßig", "gut → besser / viel → mehr / gern → lieber", "Ich tanze lieber als ich singe."],
            ["Temporalsatz", "Wenn ..., + Verb ...", "Wenn Mitternacht ist, stoßen alle an."],
          ],
        },
        tip: "Many one-syllable adjectives add an umlaut in the comparative: alt → älter, groß → größer, lang → länger, warm → wärmer.",
      },
      {
        id: "l16-g3",
        title: "Reflexive Verben & Zeitliche Reihenfolge",
        summary:
          "Talk about feelings around celebrations using reflexive verbs ('sich freuen auf/über', 'sich bedanken für', 'sich treffen mit', 'sich erinnern an') and sequence party memories clearly using 'zuerst', 'dann', 'danach', and 'zum Schluss'.",
        ruleFormula:
          "Zuerst / Dann / Danach + Verb (Pos. 2) + Subjekt + ... | sich freuen auf (Zukunft) vs. über (Geschenk)",
        patterns: [
          {
            id: "l16-p6",
            label: "Vorfreude vs. Dank (Reflexiv)",
            english: "I am looking forward to the party and thank you for the invitation.",
            fullSentence:
              "Ich freue mich auf die Party und bedanke mich für die Einladung.",
            tokens: [
              { text: "Ich", role: "SUBJ", note: "Nominativ" },
              { text: "freue", role: "VERB", note: "Position 2" },
              { text: "mich", role: "REFL", note: "Reflexiv (1. Sg.)" },
              { text: "auf die Party", role: "PREP", note: "auf + Akkusativ (Zukunft)" },
              { text: "und bedanke mich für die Einladung.", role: "END", note: "sich bedanken für" },
            ],
          },
          {
            id: "l16-p7",
            label: "Ablauf einer Feier (Reihenfolge)",
            english: "First we eat together, then we dance until midnight.",
            fullSentence: "Zuerst essen wir zusammen, danach tanzen wir bis Mitternacht.",
            tokens: [
              { text: "Zuerst", role: "PREP", note: "Schritt 1 (Vorfeld)" },
              { text: "essen", role: "VERB", note: "Position 2" },
              { text: "wir zusammen,", role: "SUBJ", note: "Subjekt nach Verb" },
              { text: "danach", role: "KONJ", note: "Schritt 2" },
              { text: "tanzen wir bis Mitternacht.", role: "END", note: "Verb (Pos. 2)" },
            ],
          },
        ],
        table: {
          caption: "Reflexive Verben & Zeitadverbien beim Feiern",
          headers: ["Ausdruck", "Präposition / Position", "Beispiel"],
          rows: [
            ["sich freuen auf", "Akkusativ (Vorfreude)", "Wir freuen uns sehr auf deine Hochzeit."],
            ["sich freuen über", "Akkusativ (Reaktion)", "Er freut sich über die schönen Blumen."],
            ["sich bedanken für", "Akkusativ", "Ich bedanke mich herzlich für das Geschenk."],
            ["sich erinnern an", "Akkusativ", "Ich erinnere mich gern an das letzte Fest."],
            ["zuerst / dann / zum Schluss", "Inversion (Verb Pos. 2)", "Zum Schluss haben alle zusammen gesungen."],
          ],
        },
        tip: "Watch the inversion after time markers: 'Zuerst wir essen' is incorrect; always put the verb right after 'Zuerst': 'Zuerst essen wir'.",
      },
    ],
    vocabCategories: [
      {
        id: "l16-v1",
        title: "Feste, Feiertage & Anlässe",
        items: [
          { id: "v16-1", german: "der Geburtstag / das Jubiläum", pluralOrForm: "die -e / die Jubiläen", english: "birthday / anniversary", example: "Am Samstag feiern wir Omas siebzigsten Geburtstag." },
          { id: "v16-2", german: "die Hochzeit", pluralOrForm: "die Hochzeiten", english: "wedding", example: "Zur Hochzeit schenken wir dem Paar eine Reise." },
          { id: "v16-3", german: "Weihnachten / Ostern", pluralOrForm: "—", english: "Christmas / Easter", example: "An Weihnachten schmückt man einen Tannenbaum." },
          { id: "v16-4", german: "Silvester / Neujahr", pluralOrForm: "—", english: "New Year's Eve / New Year's Day", example: "Um Mitternacht an Silvester wünscht man ein gutes neues Jahr." },
          { id: "v16-5", german: "der Karneval / der Fasching", pluralOrForm: "—", english: "carnival", example: "Im Fasching tragen viele Kinder bunte Kostüme." },
          { id: "v16-6", german: "das Straßenfest / die Überraschungsparty", pluralOrForm: "die -e / -s", english: "street festival / surprise party", example: "Wir planen eine heimliche Überraschungsparty." },
        ],
      },
      {
        id: "l16-v2",
        title: "Einladung, Planung & Dekoration",
        items: [
          { id: "v16-7", german: "die Einladung", pluralOrForm: "die Einladungen", english: "invitation", example: "Vielen Dank für die nette Einladung!" },
          { id: "v16-8", german: "zusagen / absagen", pluralOrForm: "sagt zu / sagt ab", english: "to accept / decline an invitation", example: "Bitte sag bis Mittwoch zu oder ab." },
          { id: "v16-9", german: "das Buffet / die Torte", pluralOrForm: "die Buffets / Torten", english: "buffet / layered cake", example: "Für das Buffet bringt jeder einen Salat mit." },
          { id: "v16-10", german: "die Dekoration / schmücken", pluralOrForm: "schmückt / geschmückt", english: "decoration / to decorate", example: "Wir schmücken den Raum mit Luftballons und Lichtern." },
          { id: "v16-11", german: "der Brauch / die Tradition", pluralOrForm: "die Bräuche / Traditionen", english: "custom / tradition", example: "Welcher Brauch gefällt dir in deinem Land am besten?" },
          { id: "v16-12", german: "das Feuerwerk / die Kerze", pluralOrForm: "die -e / die -n", english: "fireworks / candle", example: "Auf dem Geburtstagskuchen brennen zwanzig Kerzen." },
        ],
      },
      {
        id: "l16-v3",
        title: "Glückwünsche, Geschenke & Gefühle",
        items: [
          { id: "v16-13", german: "Herzlichen Glückwunsch (zum Geburtstag)!", pluralOrForm: "—", english: "Happy birthday! / Congratulations!", example: "Herzlichen Glückwunsch zur bestandenen Prüfung!" },
          { id: "v16-14", german: "Alles Gute! / Viel Erfolg!", pluralOrForm: "—", english: "All the best! / Much success!", example: "Ich wünsche euch alles Gute für die Zukunft." },
          { id: "v16-15", german: "Prost! / Zum Wohl!", pluralOrForm: "—", english: "Cheers!", example: "Lasst uns auf das Brautpaar anstoßen — Prost!" },
          { id: "v16-16", german: "das Geschenk / auspacken", pluralOrForm: "die Geschenke", english: "gift / to unwrap", example: "Das Geburtstagskind packt die Geschenke aus." },
          { id: "v16-17", german: "anstoßen / gratulieren (+ Dativ)", pluralOrForm: "stößt an / gratuliert", english: "to toast / to congratulate", example: "Alle Gäste gratulieren der Gastgeberin." },
          { id: "v16-18", german: "sich freuen auf / über", pluralOrForm: "freut sich", english: "to look forward to / be happy about", example: "Ich freue mich riesig über deinen Besuch." },
        ],
      },
    ],
    audioSection: {
      title: "Einladung & Traditionen im Gespräch",
      setting:
        "Leonie and Mateo plan Leonie's birthday gathering and compare how New Year's and birthdays are celebrated in Germany and Mexico.",
      turns: [
        {
          id: "l16-t1",
          speaker: "Leonie",
          voiceName: "Kore",
          german:
            "Hallo Mateo! Ich möchte nächste Woche meinen dreißigsten Geburtstag feiern und lade dich herzlich ein!",
          english:
            "Hi Mateo! I want to celebrate my thirtieth birthday next week and warmly invite you!",
        },
        {
          id: "l16-t2",
          speaker: "Mateo",
          voiceName: "Puck",
          german:
            "Wie schön, danke für die Einladung! Ich sage sehr gern zu und freue mich schon auf die Feier. Kann ich etwas mitbringen?",
          english:
            "How nice, thanks for the invitation! I happily accept and am already looking forward to the party. Can I bring something?",
        },
        {
          id: "l16-t3",
          speaker: "Leonie",
          voiceName: "Kore",
          german:
            "Bring einfach gute Laune mit! Zuerst essen wir am Buffet, danach machen wir Musik und tanzen. Wie feiert ihr eigentlich Geburtstage in deiner Heimat?",
          english:
            "Just bring a good mood! First we eat at the buffet, then we play music and dance. By the way, how do you celebrate birthdays in your home country?",
        },
        {
          id: "l16-t4",
          speaker: "Mateo",
          voiceName: "Puck",
          german:
            "Bei uns sind Familienfeste oft noch größer und lauter als hier! Wenn jemand Geburtstag hat, singen alle zusammen ein spezielles Lied und schlagen eine Piñata auf.",
          english:
            "At home, family parties are often even bigger and louder than here! When someone has a birthday, everyone sings a special song together and breaks open a piñata.",
        },
        {
          id: "l16-t5",
          speaker: "Leonie",
          voiceName: "Kore",
          german:
            "Das klingt fantastisch! Komm am Samstag um neunzehn Uhr vorbei — wir stoßen auf jeden Fall zusammen an!",
          english:
            "That sounds fantastic! Come by on Saturday at 7 p.m. — we'll definitely toast together!",
        },
      ],
      keyPhrases: [
        {
          id: "l16-kp1",
          german: "Ich lade dich herzlich zu meiner Feier ein.",
          english: "I warmly invite you to my celebration.",
          grammarNote: "einladen zu + Dativ (meiner Feier)",
        },
        {
          id: "l16-kp2",
          german: "Herzlichen Glückwunsch und alles Gute zum Geburtstag!",
          english: "Congratulations and all the best for your birthday!",
          grammarNote: "Standard-Glückwunsch (zu + Dativ)",
        },
        {
          id: "l16-kp3",
          german: "Bei uns feiert man viel länger als hier.",
          english: "Back home people celebrate much longer than here.",
          grammarNote: "Komparativ: länger als",
        },
        {
          id: "l16-kp4",
          german: "Zuerst grillen wir im Hof, danach gibt es Torte.",
          english: "First we barbecue in the courtyard, afterward there is cake.",
          grammarNote: "Zeitliche Reihenfolge + Inversion",
        },
      ],
    },
    fillBlanks: [
      {
        id: "l16-fb1",
        promptBefore: "Bitte",
        promptAfter: "am Samstag nicht so spät und bringt eure Freunde mit!",
        englishHint: "Please don't come too late on Saturday and bring your friends along!",
        options: ["kommt", "kommen", "kommst", "gekommen"],
        correctAnswer: "kommt",
        explanation: "Notice 'eure' and 'bringt' — addressing multiple friends ('ihr') uses the imperative 'kommt'.",
        fullSentence: "Bitte kommt am Samstag nicht so spät und bringt eure Freunde mit!",
      },
      {
        id: "l16-fb2",
        promptBefore: "Wir freuen uns schon riesig",
        promptAfter: "das Sommerfest nächste Woche.",
        englishHint: "We are already looking forward tremendously to the summer festival next week.",
        options: ["auf", "über", "für", "an"],
        correctAnswer: "auf",
        explanation: "The festival is in the future ('nächste Woche'), so use 'sich freuen auf'.",
        fullSentence: "Wir freuen uns schon riesig auf das Sommerfest nächste Woche.",
      },
      {
        id: "l16-fb3",
        promptBefore: "In Brasilien ist der Karneval viel bunter",
        promptAfter: "in Norddeutschland.",
        englishHint: "In Brazil, carnival is much more colorful than in northern Germany.",
        options: ["als", "wie", "dann", "über"],
        correctAnswer: "als",
        explanation: "Always pair comparative adjectives ('bunter') with 'als'.",
        fullSentence: "In Brasilien ist der Karneval viel bunter als in Norddeutschland.",
      },
      {
        id: "l16-fb4",
        promptBefore: "",
        promptAfter: "es zwölf Uhr schlägt, wünschen sich alle ein frohes neues Jahr.",
        englishHint: "When it strikes twelve o'clock, everyone wishes each other a happy new year.",
        options: ["Wenn", "Weil", "Dass", "Obwohl"],
        correctAnswer: "Wenn",
        explanation: "'Wenn' introduces a repeated or future point in time ('whenever / when').",
        fullSentence: "Wenn es zwölf Uhr schlägt, wünschen sich alle ein frohes neues Jahr.",
      },
      {
        id: "l16-fb5",
        promptBefore: "Ich bedanke mich herzlich",
        promptAfter: "das wunderschöne Hochzeitsgeschenk!",
        englishHint: "I thank you warmly for the wonderful wedding gift!",
        options: ["für", "auf", "mit", "über"],
        correctAnswer: "für",
        explanation: "The fixed reflexive verb phrase is 'sich bedanken für + Akkusativ'.",
        fullSentence: "Ich bedanke mich herzlich für das wunderschöne Hochzeitsgeschenk!",
      },
      {
        id: "l16-fb6",
        promptBefore: "Zuerst dekorieren wir das Wohnzimmer,",
        promptAfter: "backen wir den Kuchen.",
        englishHint: "First we decorate the living room, afterward we bake the cake.",
        options: ["danach", "weil", "ob", "um"],
        correctAnswer: "danach",
        explanation: "'danach' sequences the next step in time and keeps the verb 'backen' right in Position 2.",
        fullSentence: "Zuerst dekorieren wir das Wohnzimmer, danach backen wir den Kuchen.",
      },
    ],
    sentenceBuilders: [
      {
        id: "l16-sb1",
        instruction: "Write a warm invitation sentence using a modal verb.",
        englishMeaning: "Would you like to come to our party on Friday?",
        targetWords: ["Möchtest", "du", "am", "Freitag", "zu", "unserer", "Party", "kommen?"],
        distractorWords: ["kommst", "unsere"],
        grammarHint: "Start with 'Möchtest', use 'zu + Dativ' ('unserer Party'), and put 'kommen' at the end.",
      },
      {
        id: "l16-sb2",
        instruction: "Compare two traditions using 'als'.",
        englishMeaning: "Weddings are often celebrated longer in my country than here.",
        targetWords: ["Hochzeiten", "werden", "in", "meinem", "Land", "oft", "länger", "als", "hier", "gefeiert."],
        distractorWords: ["wie", "lang"],
        grammarHint: "Place 'länger als hier' before the final Partizip II 'gefeiert'.",
      },
      {
        id: "l16-sb3",
        instruction: "Sequence a celebration with 'Zuerst' and 'danach'.",
        englishMeaning: "First we sing a song, afterward everyone opens the presents.",
        targetWords: ["Zuerst", "singen", "wir", "ein", "Lied,", "danach", "packen", "alle", "die", "Geschenke", "aus."],
        distractorWords: ["wir singen", "auspacken"],
        grammarHint: "Remember verb-in-Position-2 after both 'Zuerst' and 'danach'!",
      },
    ],
    listeningDrill: {
      title: "Sprachnachricht: Planung fürs Straßenfest",
      speakerStyle: "Enthusiastic, warm neighborhood organizer leaving a voice message",
      spokenText:
        "Hallo zusammen! Am nächsten Sonntag findet wieder unser großes Straßenfest statt. Zuerst bauen wir um zehn Uhr die Tische im Hof auf. Wenn jemand Zeit hat, bringt bitte Salate oder Kuchen für das Buffet mit! Zum Schluss spielt ab neunzehn Uhr eine Live-Band. Ich freue mich auf euch!",
      transcriptEnglish:
        "Hi everyone! Next Sunday our big street festival is taking place again. First we will set up the tables in the courtyard at ten o'clock. If anyone has time, please bring salads or cakes for the buffet! Finally, a live band will play starting at 7 p.m. I look forward to seeing you!",
      questions: [
        {
          id: "l16-lq1",
          question: "Was sollen die Nachbarn fürs Buffet mitbringen?",
          options: ["Salate oder Kuchen", "Getränkekisten", "Stühle und Lampen"],
          correctAnswer: "Salate oder Kuchen",
          explanation: "She asks: 'bringt bitte Salate oder Kuchen für das Buffet mit!'",
        },
        {
          id: "l16-lq2",
          question: "Was passiert zum Schluss ab 19 Uhr?",
          options: [
            "Eine Live-Band spielt.",
            "Alle gehen nach Hause.",
            "Es gibt ein Frühstück.",
          ],
          correctAnswer: "Eine Live-Band spielt.",
          explanation: "She says: 'Zum Schluss spielt ab neunzehn Uhr eine Live-Band.'",
        },
      ],
    },
    practicalLab: {
      title: "Einladungskarte-Werkstatt",
      description:
        "Compose a warm, natural German birthday invitation card and hear it read aloud.",
      documentHeading: "Einladung zu meiner Geburtstagsfeier",
      fields: [
        {
          id: "l16-pf1",
          label: "Begrüßung (Greeting)",
          prompt: "Address a group of close friends warmly:",
          options: [
            "Liebe Freunde,",
            "Sehr geehrte Damen und Herren,",
            "Hallo Herr Freund,",
          ],
          correctAnswer: "Liebe Freunde,",
          explanation: "Informal invitations to friends open with 'Liebe Freunde,' or 'Liebe/r [Name],'.",
        },
        {
          id: "l16-pf2",
          label: "Einladung & Anlass (Reason)",
          prompt: "Invite them to your celebration next Saturday:",
          options: [
            "ich werde bald fünfundzwanzig und lade euch herzlich zu meiner Feier am Samstag ein.",
            "ich habe Geburtstag und ihr müsst kommen.",
            "am Samstag wir feiern viel Geburtstage.",
          ],
          correctAnswer:
            "ich werde bald fünfundzwanzig und lade euch herzlich zu meiner Feier am Samstag ein.",
          explanation: "Use 'jemanden herzlich zu + Dativ einladen' with 'ein' at the end.",
        },
        {
          id: "l16-pf3",
          label: "Imperativ / Bitte (Call to Action)",
          prompt: "Ask them to RSVP and bring good vibes:",
          options: [
            "Kommt um 19 Uhr vorbei und sagt mir bitte bis Mittwoch Bescheid!",
            "Kommen Sie bitte pünktlich zum Schalter!",
            "Bringst du alle Salate mit!",
          ],
          correctAnswer:
            "Kommt um 19 Uhr vorbei und sagt mir bitte bis Mittwoch Bescheid!",
          explanation: "Both verbs use the plural informal imperative ('ihr': Kommt / sagt).",
        },
        {
          id: "l16-pf4",
          label: "Schluss (Closing)",
          prompt: "End with warm anticipation:",
          options: [
            "Ich freue mich riesig auf euch!",
            "Mit freundlichen Grüßen, Antragsteller",
            "Ich bedanke mich für die Behörde.",
          ],
          correctAnswer: "Ich freue mich riesig auf euch!",
          explanation: "'sich freuen auf + Akkusativ' expresses excitement for the upcoming party.",
        },
      ],
      compiledTemplate:
        "Liebe Freunde, ich werde bald fünfundzwanzig und lade euch herzlich zu meiner Feier am Samstag ein. Kommt um 19 Uhr vorbei und sagt mir bitte bis Mittwoch Bescheid! Ich freue mich riesig auf euch!",
    },
  },
];
