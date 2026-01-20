// ==============================================
// ARCANA ARCANUM - COMPLETE TAROT PORTAL
// ==============================================

document.addEventListener('DOMContentLoaded', function() {
    console.log('🔮 Arcana Arcanum Tarot Portal Fully Activated 🔮');
    
    // ==================== LANGUAGE SYSTEM ====================
    let currentLanguage = 'en';
    const translations = {
        en: {
            // UI Elements
            heroTitle: "ARCANA ARCANUM",
            heroTagline: "Where Cards Reveal Secrets & Destiny Unfolds",
            heroDescription: "Enter your birth details to unlock tarot wisdom, card meanings, and mystical insights woven by the ancient decks.",
            enterPortal: "ENTER THE TAROT PORTAL",
            scrollHint: "Scroll to Begin Journey",
            
            // Mystical Experience Section
            mysticalExperience: "THE TAROT EXPERIENCE",
            mysticalSubtitle: "Three pillars of tarot revelation await your discovery",
            majorArcana: "Major Arcana",
            majorArcanaDesc: "Uncover your life's archetypal journey with precise tarot calculations based on celestial alignments at your moment of birth.",
            majorArcanaDetail: "22 Archetypal Cards",
            suitAnalysis: "Elemental Suits",
            suitAnalysisDesc: "Discover how the four suits (Wands, Cups, Swords, Pentacles) influence your life path and elemental nature.",
            suitAnalysisDetail: "Elemental Correspondences",
            arcaneGuidance: "Mystic Guidance",
            arcaneGuidanceDesc: "Receive personalized tarot guidance, life path insights, and mystical advice from the ancient card wisdom.",
            arcaneGuidanceDetail: "Ancient Card Wisdom",
            
            // Form
            dateLabel: "DATE OF MYSTICAL ARRIVAL",
            dateHint: "The cards were waiting for this precise moment",
            advancedInsights: "Include advanced card insights",
            moonPhase: "Calculate card reversals",
            unlockButton: "REVEAL YOUR TAROT CARD",
            privacyNote: "Your birth data remains ephemeral - not stored, only interpreted",
            
            // Results
            cosmicManifest: "YOUR PERSONAL TAROT CARD",
            consultAgain: "DRAW ANOTHER CARD",
            essentialNature: "CARD MEANING",
            cosmicElements: "ELEMENT & PLANET",
            soulResonance: "GUIDANCE",
            temporalSignature: "LIFE PATH",
            associatedTarot: "REVERSED MEANING",
            resonantCrystal: "RESONANT CRYSTAL",
            celestialGuidance: "CARD WISDOM",
            easternEcho: "COMPLEMENTARY CARD",
            
            // Actions
            shareManifest: "SHARE CARD",
            downloadReading: "DOWNLOAD READING",
            getQRCode: "GET CARD QR",
            
            // Footer
            cosmicWisdom: "Tarot Wisdom Since 2023",
            stellarBlog: "Tarot Blog",
            cosmicLibrary: "Card Meanings",
            contactOracles: "Contact Readers",
            privacyCovenant: "Privacy Covenant",
            wovenWith: "Woven with stardust and",
            allRights: "All mystical rights reserved"
        },
        es: {
            heroTitle: "ARCANA ARCANUM",
            heroTagline: "Donde las Cartas Revelan Secretos y el Destino se Desvela",
            heroDescription: "Ingresa tus datos de nacimiento para desbloquear sabiduría del tarot, significados de cartas e insights místicos tejidos por los antiguos mazos.",
            enterPortal: "ENTRAR AL PORTAL DEL TAROT",
            scrollHint: "Desplázate para Comenzar el Viaje",
            
            mysticalExperience: "LA EXPERIENCIA DEL TAROT",
            mysticalSubtitle: "Tres pilares de revelación del tarot aguardan tu descubrimiento",
            majorArcana: "Arcanos Mayores",
            majorArcanaDesc: "Descubre tu viaje arquetípico vital con cálculos precisos del tarot basados en alineaciones celestiales en tu momento de nacimiento.",
            majorArcanaDetail: "22 Arcanos Mayores",
            suitAnalysis: "Palos Elementales",
            suitAnalysisDesc: "Descubre cómo los cuatro palos (Bastos, Copas, Espadas, Oros) influyen en tu camino vital y naturaleza elemental.",
            suitAnalysisDetail: "Correspondencias Elementales",
            arcaneGuidance: "Guía Mística",
            arcaneGuidanceDesc: "Recibe guía de tarot personalizada, insights sobre tu camino vital y consejos místicos de la antigua sabiduría de las cartas.",
            arcaneGuidanceDetail: "Sabiduría de Cartas Antigua",
            
            dateLabel: "FECHA DE LLEGADA MÍSTICA",
            dateHint: "Las cartas estaban esperando este preciso momento",
            advancedInsights: "Incluir insights avanzados de cartas",
            moonPhase: "Calcular cartas invertidas",
            unlockButton: "REVELAR TU CARTA DEL TAROT",
            privacyNote: "Tus datos de nacimiento permanecen efímeros - no se almacenan, solo se interpretan",
            
            cosmicManifest: "TU CARTA PERSONAL DEL TAROT",
            consultAgain: "SACAR OTRA CARTA",
            essentialNature: "SIGNIFICADO DE CARTA",
            cosmicElements: "ELEMENTO Y PLANETA",
            soulResonance: "GUÍA",
            temporalSignature: "CAMINO DE VIDA",
            associatedTarot: "SIGNIFICADO INVERTIDO",
            resonantCrystal: "CRISTAL RESONANTE",
            celestialGuidance: "SABIDURÍA DE CARTA",
            easternEcho: "CARTA COMPLEMENTARIA",
            
            shareManifest: "COMPARTIR CARTA",
            downloadReading: "DESCARGAR LECTURA",
            getQRCode: "OBTENER QR DE CARTA",
            
            cosmicWisdom: "Sabiduría del Tarot Desde 2023",
            stellarBlog: "Blog de Tarot",
            cosmicLibrary: "Significados de Cartas",
            contactOracles: "Contactar Lectores",
            privacyCovenant: "Pacto de Privacidad",
            wovenWith: "Tejido con polvo de estrellas y",
            allRights: "Todos los derechos místicos reservados"
        },
        fr: {
            heroTitle: "ARCANA ARCANUM",
            heroTagline: "Où les Cartes Révèlent des Secrets et le Destin se Dévoile",
            heroDescription: "Entrez vos détails de naissance pour débloquer la sagesse du tarot, les significations des cartes et les aperçus mystiques tissés par les anciens jeux.",
            enterPortal: "ENTRER DANS LE PORTAL DU TAROT",
            scrollHint: "Faites défiler pour Commencer le Voyage",
            
            mysticalExperience: "L'EXPÉRIENCE DU TAROT",
            mysticalSubtitle: "Trois piliers de révélation du tarot attendent votre découverte",
            majorArcana: "Arcanes Majeurs",
            majorArcanaDesc: "Découvrez votre voyage archétypal de vie avec des calculs de tarot précis basés sur les alignements célestes au moment de votre naissance.",
            majorArcanaDetail: "22 Arcanes Majeurs",
            suitAnalysis: "Couleurs Élémentaires",
            suitAnalysisDesc: "Découvrez comment les quatre couleurs (Bâtons, Coupes, Épées, Deniers) influencent votre chemin de vie et votre nature élémentaire.",
            suitAnalysisDetail: "Correspondances Élémentaires",
            arcaneGuidance: "Conseil Mystique",
            arcaneGuidanceDesc: "Recevez des conseils de tarot personnalisés, des aperçus sur votre chemin de vie et des conseils mystiques de l'ancienne sagesse des cartes.",
            arcaneGuidanceDetail: "Sagesse Ancienne des Cartes",
            
            dateLabel: "DATE D'ARRIVÉE MYSTIQUE",
            dateHint: "Les cartes attendaient ce moment précis",
            advancedInsights: "Inclure des aperçus avancés des cartes",
            moonPhase: "Calculer les cartes inversées",
            unlockButton: "RÉVÉLER VOTRE CARTE DE TAROT",
            privacyNote: "Vos données de naissance restent éphémères - non stockées, seulement interprétées",
            
            cosmicManifest: "VOTRE CARTE DE TAROT PERSONNELLE",
            consultAgain: "TIRER UNE AUTRE CARTE",
            essentialNature: "SIGNIFICATION DE CARTE",
            cosmicElements: "ÉLÉMENT ET PLANÈTE",
            soulResonance: "CONSEIL",
            temporalSignature: "CHEMIN DE VIE",
            associatedTarot: "SIGNIFICATION INVERSÉE",
            resonantCrystal: "CRISTAL RÉSONANT",
            celestialGuidance: "SAGESSE DE CARTE",
            easternEcho: "CARTE COMPLÉMENTAIRE",
            
            shareManifest: "PARTAGER LA CARTE",
            downloadReading: "TÉLÉCHARGER LA LECTURE",
            getQRCode: "OBTENIR LE QR DE CARTE",
            
            cosmicWisdom: "Sagesse du Tarot Depuis 2023",
            stellarBlog: "Blog du Tarot",
            cosmicLibrary: "Significations des Cartes",
            contactOracles: "Contacter les Lecteurs",
            privacyCovenant: "Pacte de Confidentialité",
            wovenWith: "Tissé avec de la poussière d'étoiles et",
            allRights: "Tous droits mystiques réservés"
        },
        de: {
            heroTitle: "ARCANA ARCANUM",
            heroTagline: "Wo Karten Geheimnisse Enthüllen und Sich Das Schicksal Offenbart",
            heroDescription: "Geben Sie Ihre Geburtsdaten ein, um Tarot-Weisheit, Kartenbedeutungen und mystische Einblicke freizuschalten, die von den alten Decks gewebt wurden.",
            enterPortal: "BETRETEN SIE DAS TAROT-PORTAL",
            scrollHint: "Scrollen Sie, um die Reise zu Beginnen",
            
            mysticalExperience: "DIE TAROT-ERFAHRUNG",
            mysticalSubtitle: "Drei Säulen der Tarot-Offenbarung erwarten Ihre Entdeckung",
            majorArcana: "Große Arkana",
            majorArcanaDesc: "Entdecken Sie Ihre archetypische Lebensreise mit präzisen Tarot-Berechnungen basierend auf himmlischen Ausrichtungen zu Ihrem Geburtsmoment.",
            majorArcanaDetail: "22 Arkana-Karten",
            suitAnalysis: "Elementare Farben",
            suitAnalysisDesc: "Entdecken Sie, wie die vier Farben (Stäbe, Kelche, Schwerter, Münzen) Ihren Lebensweg und Ihre elementare Natur beeinflussen.",
            suitAnalysisDetail: "Elementare Entsprechungen",
            arcaneGuidance: "Mystische Führung",
            arcaneGuidanceDesc: "Erhalten Sie persönliche Tarot-Führung, Lebensweg-Einblicke und mystische Ratschläge aus der alten Kartenweisheit.",
            arcaneGuidanceDetail: "Alte Kartenweisheit",
            
            dateLabel: "DATUM DER MYSTISCHEN ANKUNFT",
            dateHint: "Die Karten warteten auf diesen genauen Moment",
            advancedInsights: "Erweiterte Karten-Einblicke einschließen",
            moonPhase: "Umgekehrte Karten berechnen",
            unlockButton: "IHR TAROT-KARTE ENTHÜLLEN",
            privacyNote: "Ihre Geburtsdaten bleiben ephemer - nicht gespeichert, nur interpretiert",
            
            cosmicManifest: "IHRE PERSÖNLICHE TAROT-KARTE",
            consultAgain: "EINE ANDERE KARTE ZIEHEN",
            essentialNature: "KARTENBEDEUTUNG",
            cosmicElements: "ELEMENT UND PLANET",
            soulResonance: "FÜHRUNG",
            temporalSignature: "LEBENSWEG",
            associatedTarot: "UMGEKEHRTE BEDEUTUNG",
            resonantCrystal: "RESONIERENDER KRISTALL",
            celestialGuidance: "KARTENWEISHEIT",
            easternEcho: "ERGÄNZENDE KARTE",
            
            shareManifest: "KARTE TEILEN",
            downloadReading: "LESUNG HERUNTERLADEN",
            getQRCode: "KARTEN-QR ERHALTEN",
            
            cosmicWisdom: "Tarot-Weisheit Seit 2023",
            stellarBlog: "Tarot-Blog",
            cosmicLibrary: "Kartenbedeutungen",
            contactOracles: "Leser Kontaktieren",
            privacyCovenant: "Datenschutzvereinbarung",
            wovenWith: "Gewebt mit Sternenstaub und",
            allRights: "Alle mystischen Rechte vorbehalten"
        }
    };
    
    // TAROT CARD DATA FOR 22 MAJOR ARCANA
    const tarotTranslations = {
        en: {
            fool: {
                name: "THE FOOL",
                number: "Card 0",
                description: "The Infinite Beginner - Leap of Faith",
                traits: "Innocence, New Beginnings, Spontaneity, Free Spirit",
                element: "Air • Uranus • Limitless Potential",
                guidance: "Trust the journey even when you can't see the path ahead.",
                reversed: "Recklessness, Naivety, Missed Opportunities",
                crystal: "Citrine - Joy & Positivity",
                suit: "Major Arcana"
            },
            magician: {
                name: "THE MAGICIAN",
                number: "Card I",
                description: "The Architect of Reality - Master of Manifestation",
                traits: "Willpower, Resourcefulness, Skill, Manifestation",
                element: "Mercury • Air • Universal Consciousness",
                guidance: "Now is the time to act. Your will shapes reality.",
                reversed: "Manipulation, Untapped potential, Delays",
                crystal: "Clear Quartz - Amplification & Clarity",
                suit: "Major Arcana"
            },
            high_priestess: {
                name: "THE HIGH PRIESTESS",
                number: "Card II",
                description: "The Keeper of Secrets - Voice of Intuition",
                traits: "Intuition, Mystery, Subconscious, Divine Feminine",
                element: "Moon • Water • Hidden Knowledge",
                guidance: "Listen to your inner voice; the answers are within.",
                reversed: "Secrets Revealed, Ignored Intuition, Confusion",
                crystal: "Moonstone - Intuition & Dreams",
                suit: "Major Arcana"
            },
            empress: {
                name: "THE EMPRESS",
                number: "Card III",
                description: "The Mother of Creation - Divine Feminine",
                traits: "Fertility, Abundance, Nurturing, Sensuality",
                element: "Venus • Earth • Creative Power",
                guidance: "Nurture your creations and they will flourish.",
                reversed: "Creative Block, Smothering, Infertility",
                crystal: "Rose Quartz - Love & Compassion",
                suit: "Major Arcana"
            },
            emperor: {
                name: "THE EMPEROR",
                number: "Card IV",
                description: "The Father of Structure - Divine Masculine",
                traits: "Authority, Stability, Structure, Leadership",
                element: "Aries • Fire • Ordered Power",
                guidance: "Establish structure and boundaries for success.",
                reversed: "Domination, Rigidity, Lack of Control",
                crystal: "Ruby - Passion & Leadership",
                suit: "Major Arcana"
            },
            hierophant: {
                name: "THE HIEROPHANT",
                number: "Card V",
                description: "The Spiritual Teacher - Bridge to Divine",
                traits: "Tradition, Belief Systems, Conformity, Spiritual Wisdom",
                element: "Taurus • Earth • Established Order",
                guidance: "Seek wisdom in traditional knowledge and mentors.",
                reversed: "Rebellion, Unconventional Beliefs, Dogma",
                crystal: "Lapis Lazuli - Wisdom & Truth",
                suit: "Major Arcana"
            },
            lovers: {
                name: "THE LOVERS",
                number: "Card VI",
                description: "The Divine Union - Choice and Harmony",
                traits: "Love, Harmony, Relationships, Choices",
                element: "Gemini • Air • Soul Connections",
                guidance: "Follow your heart but use discernment in choices.",
                reversed: "Imbalance, Disharmony, Poor Choices",
                crystal: "Emerald - Love & Fidelity",
                suit: "Major Arcana"
            },
            chariot: {
                name: "THE CHARIOT",
                number: "Card VII",
                description: "The Victorious Warrior - Willpower Triumphs",
                traits: "Willpower, Victory, Determination, Control",
                element: "Cancer • Water • Directed Energy",
                guidance: "Harness opposing forces to move forward with control.",
                reversed: "Lack of Direction, Aggression, Defeat",
                crystal: "Carnelian - Motivation & Courage",
                suit: "Major Arcana"
            },
            strength: {
                name: "STRENGTH",
                number: "Card VIII",
                description: "The Tamed Beast - Courage Through Compassion",
                traits: "Courage, Patience, Compassion, Inner Strength",
                element: "Leo • Fire • Gentle Power",
                guidance: "True strength comes from compassion, not force.",
                reversed: "Self-Doubt, Weakness, Insecurity",
                crystal: "Tiger's Eye - Confidence & Protection",
                suit: "Major Arcana"
            },
            hermit: {
                name: "THE HERMIT",
                number: "Card IX",
                description: "The Wise Guide - Inner Light",
                traits: "Introspection, Solitude, Wisdom, Spiritual Guidance",
                element: "Virgo • Earth • Inner Light",
                guidance: "Withdraw to find the answers within your soul.",
                reversed: "Isolation, Withdrawal, Ignoring Guidance",
                crystal: "Amethyst - Spirituality & Intuition",
                suit: "Major Arcana"
            },
            wheel: {
                name: "WHEEL OF FORTUNE",
                number: "Card X",
                description: "The Cycle of Destiny - Turning of Fate",
                traits: "Cycles, Destiny, Change, Fortune",
                element: "Jupiter • Fire • Cosmic Cycles",
                guidance: "Embrace change; cycles always turn in your favor.",
                reversed: "Bad Luck, Resistance to Change, Downward Cycle",
                crystal: "Pyrite - Luck & Prosperity",
                suit: "Major Arcana"
            },
            justice: {
                name: "JUSTICE",
                number: "Card XI",
                description: "The Cosmic Balance - Truth and Fairness",
                traits: "Justice, Fairness, Truth, Cause and Effect",
                element: "Libra • Air • Divine Balance",
                guidance: "Every action has a consequence; seek balance.",
                reversed: "Injustice, Unfairness, Dishonesty",
                crystal: "Sodalite - Truth & Logic",
                suit: "Major Arcana"
            },
            hanged: {
                name: "THE HANGED MAN",
                number: "Card XII",
                description: "The Suspended Sage - New Perspective",
                traits: "Sacrifice, Surrender, New Perspective, Enlightenment",
                element: "Neptune • Water • Spiritual Surrender",
                guidance: "Sometimes surrender brings greater understanding.",
                reversed: "Stagnation, Martyrdom, Resistance",
                crystal: "Aquamarine - Calm & Perspective",
                suit: "Major Arcana"
            },
            death: {
                name: "DEATH",
                number: "Card XIII",
                description: "The Great Transformer - Endings and Beginnings",
                traits: "Transformation, Endings, Change, Rebirth",
                element: "Scorpio • Water • Profound Change",
                guidance: "Embrace endings; they make space for new beginnings.",
                reversed: "Resistance to Change, Stagnation, Fear",
                crystal: "Obsidian - Transformation & Protection",
                suit: "Major Arcana"
            },
            temperance: {
                name: "TEMPERANCE",
                number: "Card XIV",
                description: "The Alchemist - Balance and Harmony",
                traits: "Balance, Moderation, Patience, Alchemy",
                element: "Sagittarius • Fire • Divine Fusion",
                guidance: "Find the middle path; blend opposites harmoniously.",
                reversed: "Imbalance, Excess, Conflict",
                crystal: "Labradorite - Magic & Transformation",
                suit: "Major Arcana"
            },
            devil: {
                name: "THE DEVIL",
                number: "Card XV",
                description: "The Shadow Self - Bondage and Liberation",
                traits: "Bondage, Materialism, Shadow Work, Temptation",
                element: "Capricorn • Earth • Earthly Chains",
                guidance: "Recognize your chains to break free from them.",
                reversed: "Freedom, Release, Overcoming Addiction",
                crystal: "Black Tourmaline - Protection & Grounding",
                suit: "Major Arcana"
            },
            tower: {
                name: "THE TOWER",
                number: "Card XVI",
                description: "The Sudden Awakening - Breaking Illusions",
                traits: "Sudden Change, Upheaval, Revelation, Awakening",
                element: "Mars • Fire • Divine Intervention",
                guidance: "Sometimes destruction clears the way for truth.",
                reversed: "Avoidance, Fear of Change, Delayed Breakdown",
                crystal: "Fire Opal - Transformation & Energy",
                suit: "Major Arcana"
            },
            star: {
                name: "THE STAR",
                number: "Card XVII",
                description: "The Celestial Guide - Hope and Inspiration",
                traits: "Hope, Inspiration, Serenity, Spiritual Guidance",
                element: "Aquarius • Air • Divine Inspiration",
                guidance: "Have faith; the universe is guiding you to your destiny.",
                reversed: "Hopelessness, Lack of Faith, Disconnection",
                crystal: "Celestite - Divine Connection & Peace",
                suit: "Major Arcana"
            },
            moon: {
                name: "THE MOON",
                number: "Card XVIII",
                description: "The Subconscious Realm - Illusion and Intuition",
                traits: "Illusion, Fear, Subconscious, Intuition",
                element: "Pisces • Water • Hidden Depths",
                guidance: "Trust your intuition to navigate through uncertainty.",
                reversed: "Revelation, Clarity, Release of Fear",
                crystal: "Moonstone - Intuition & Emotional Balance",
                suit: "Major Arcana"
            },
            sun: {
                name: "THE SUN",
                number: "Card XIX",
                description: "The Radiant Joy - Success and Vitality",
                traits: "Joy, Success, Vitality, Enlightenment",
                element: "Sun • Fire • Life Force",
                guidance: "Bask in the warmth of success and positive energy.",
                reversed: "Temporary Setback, Clouds Blocking Joy",
                crystal: "Sunstone - Joy & Personal Power",
                suit: "Major Arcana"
            },
            judgement: {
                name: "JUDGEMENT",
                number: "Card XX",
                description: "The Cosmic Calling - Awakening and Rebirth",
                traits: "Judgement, Rebirth, Inner Calling, Absolution",
                element: "Pluto • Fire • Spiritual Awakening",
                guidance: "Answer your inner calling; it's time for renewal.",
                reversed: "Self-Doubt, Fear of Judgement, Refusal of Call",
                crystal: "Clear Quartz - Clarity & Amplification",
                suit: "Major Arcana"
            },
            world: {
                name: "THE WORLD",
                number: "Card XXI",
                description: "The Cosmic Completion - Wholeness and Success",
                traits: "Completion, Integration, Accomplishment, Wholeness",
                element: "Saturn • Earth • Cosmic Completion",
                guidance: "You have achieved a major cycle; celebrate your success.",
                reversed: "Incompletion, Lack of Closure, Delay",
                crystal: "Malachite - Transformation & Completion",
                suit: "Major Arcana"
            }
        },
        es: {
            fool: {
                name: "EL LOCO",
                number: "Carta 0",
                description: "El Principiante Infinito - Salto de Fe",
                traits: "Inocencia, Nuevos Comienzos, Espontaneidad, Espíritu Libre",
                element: "Aire • Urano • Potencial Ilimitado",
                guidance: "Confía en el viaje incluso cuando no puedas ver el camino.",
                reversed: "Imprudencia, Ingenuidad, Oportunidades Perdidas",
                crystal: "Citrino - Alegría y Positividad",
                suit: "Arcano Mayor"
            },
            magician: {
                name: "EL MAGO",
                number: "Carta I",
                description: "El Arquitecto de la Realidad - Maestro de la Manifestación",
                traits: "Voluntad, Ingenio, Habilidad, Manifestación",
                element: "Mercurio • Aire • Conciencia Universal",
                guidance: "Ahora es el momento de actuar. Tu voluntad moldea la realidad.",
                reversed: "Manipulación, Potencial sin explotar, Retrasos",
                crystal: "Cuarzo Transparente - Amplificación y Claridad",
                suit: "Arcano Mayor"
            }
        },
        fr: {
            fool: {
                name: "LE MAT",
                number: "Carte 0",
                description: "Le Débutant Infini - Saut de Foi",
                traits: "Innocence, Nouveaux Départs, Spontanéité, Esprit Libre",
                element: "Air • Uranus • Potentiel Illimité",
                guidance: "Faites confiance au voyage même lorsque vous ne voyez pas le chemin.",
                reversed: "Imprudence, Naïveté, Opportunités Manquées",
                crystal: "Citrine - Joie et Positivité",
                suit: "Arcane Majeur"
            },
            magician: {
                name: "LE BATELEUR",
                number: "Carte I",
                description: "L'Architecte de la Réalité - Maître de la Manifestation",
                traits: "Volonté, Ingéniosité, Compétence, Manifestation",
                element: "Mercure • Air • Conscience Universelle",
                guidance: "Le moment est venu d'agir. Votre volonté façonne la réalité.",
                reversed: "Manipulation, Potentiel Inexploité, Retards",
                crystal: "Quartz Clair - Amplification et Clarté",
                suit: "Arcane Majeur"
            }
        },
        de: {
            fool: {
                name: "DER NARR",
                number: "Karte 0",
                description: "Der Unendliche Anfänger - Glaubenssprung",
                traits: "Unschuld, Neuanfänge, Spontaneität, Freigeist",
                element: "Luft • Uranus • Grenzenloses Potenzial",
                guidance: "Vertrauen Sie der Reise, auch wenn Sie den Weg nicht sehen.",
                reversed: "Leichtsinnigkeit, Naivität, Verpasste Gelegenheiten",
                crystal: "Citrin - Freude und Positivität",
                suit: "Große Arkana"
            },
            magician: {
                name: "DER MAGIER",
                number: "Karte I",
                description: "Der Architekt der Realität - Meister der Manifestation",
                traits: "Willenskraft, Einfallsreichtum, Geschick, Manifestation",
                element: "Merkur • Luft • Universelles Bewusstsein",
                guidance: "Jetzt ist die Zeit zu handeln. Ihr Wille formt die Realität.",
                reversed: "Manipulation, Unausgeschöpftes Potenzial, Verzögerungen",
                crystal: "Bergkristall - Verstärkung und Klarheit",
                suit: "Große Arkana"
            }
        }
    };
    
    // ==================== LANGUAGE FUNCTIONS ====================
    function setLanguage(lang) {
        currentLanguage = lang;
        
        document.querySelectorAll('.lang-btn').forEach(btn => {
            btn.classList.remove('active');
            if (btn.getAttribute('data-lang') === lang) {
                btn.classList.add('active');
            }
        });
        
        updatePageContent();
        localStorage.setItem('arcana-language', lang);
        playButtonSound();
        showMysticalAlert(getLanguageName(lang) + ' language activated', 'info');
    }
    
    function getLanguageName(code) {
        const names = {
            'en': 'English',
            'es': 'Español',
            'fr': 'Français',
            'de': 'Deutsch'
        };
        return names[code] || code;
    }
    
    function updatePageContent() {
        const t = translations[currentLanguage];
        
        // Update hero section
        const heroDescription = document.querySelector('.hero-description');
        if (heroDescription) heroDescription.textContent = t.heroDescription;
        
        const scrollHint = document.querySelector('.scroll-hint span');
        if (scrollHint) scrollHint.textContent = t.scrollHint;
        
        const portalBtn = document.querySelector('.portal-btn');
        if (portalBtn) {
            portalBtn.innerHTML = `<span class="btn-text">${t.enterPortal}</span><i class="fas fa-door-open btn-icon"></i>`;
        }
        
        // Update Tarot Experience Section
        const sectionTitle = document.querySelector('.section-title');
        if (sectionTitle) {
            sectionTitle.innerHTML = `<i class="fas fa-eye"></i> ${t.mysticalExperience}`;
        }
        
        const sectionSubtitle = document.querySelector('.section-subtitle');
        if (sectionSubtitle) {
            sectionSubtitle.textContent = t.mysticalSubtitle;
        }
        
        // Update tarot cards in the about section
        const tarotCards = document.querySelectorAll('.arcane-grid .tarot-card');
        if (tarotCards.length >= 3) {
            tarotCards[0].querySelector('h3').textContent = t.majorArcana;
            tarotCards[0].querySelector('p').textContent = t.majorArcanaDesc;
            tarotCards[0].querySelector('.card-detail span').textContent = t.majorArcanaDetail;
            
            tarotCards[1].querySelector('h3').textContent = t.suitAnalysis;
            tarotCards[1].querySelector('p').textContent = t.suitAnalysisDesc;
            tarotCards[1].querySelector('.card-detail span').textContent = t.suitAnalysisDetail;
            
            tarotCards[2].querySelector('h3').textContent = t.arcaneGuidance;
            tarotCards[2].querySelector('p').textContent = t.arcaneGuidanceDesc;
            tarotCards[2].querySelector('.card-detail span').textContent = t.arcaneGuidanceDetail;
        }
        
        // Update form section
        const formLabel = document.querySelector('.form-label');
        if (formLabel) {
            formLabel.innerHTML = `<i class="fas fa-calendar-star"></i> ${t.dateLabel}`;
        }
        
        const formHint = document.querySelector('.form-hint');
        if (formHint) formHint.textContent = t.dateHint;
        
        const advancedInsightsLabel = document.querySelector('label[for="advanced-insights"]');
        if (advancedInsightsLabel) {
            advancedInsightsLabel.innerHTML = `<i class="fas fa-stars"></i> ${t.advancedInsights}`;
        }
        
        const moonPhaseLabel = document.querySelector('label[for="moon-phase"]');
        if (moonPhaseLabel) {
            moonPhaseLabel.innerHTML = `<i class="fas fa-moon"></i> ${t.moonPhase}`;
        }
        
        const revealBtn = document.querySelector('.reveal-btn');
        if (revealBtn) {
            revealBtn.innerHTML = `<i class="fas fa-unlock"></i> ${t.unlockButton}<div class="btn-shine"></div>`;
        }
        
        const privacyNote = document.querySelector('.privacy-note');
        if (privacyNote) {
            privacyNote.innerHTML = `<i class="fas fa-lock"></i> ${t.privacyNote}`;
        }
        
        // Update results section if visible
        const resultsSection = document.getElementById('results');
        if (resultsSection && resultsSection.style.display !== 'none') {
            const resultsHeader = document.querySelector('.results-header h2');
            if (resultsHeader) {
                resultsHeader.innerHTML = `<i class="fas fa-scroll-old"></i> ${t.cosmicManifest}`;
            }
            
            const resetBtn = document.querySelector('#reset-btn');
            if (resetBtn) {
                resetBtn.innerHTML = `<i class="fas fa-redo-alt"></i> ${t.consultAgain}`;
            }
            
            // Update card details
            document.querySelectorAll('.detail-item h4').forEach((h4, index) => {
                const titles = [t.essentialNature, t.cosmicElements, t.soulResonance, t.temporalSignature];
                if (titles[index]) h4.textContent = titles[index];
            });
            
            // Update insight items
            document.querySelectorAll('.insight-item h4').forEach((h4, index) => {
                const titles = [t.associatedTarot, t.resonantCrystal, t.celestialGuidance];
                if (titles[index]) {
                    const icon = h4.querySelector('i').cloneNode(true);
                    h4.innerHTML = `${icon.outerHTML} ${titles[index]}`;
                }
            });
            
            // Update complementary card title
            const compTitle = document.querySelector('.complementary-card h4');
            if (compTitle) {
                const currentCard = document.getElementById('complementary-card').textContent;
                compTitle.innerHTML = `<i class="fas fa-cards"></i> ${t.easternEcho}: <span id="complementary-card">${currentCard}</span>`;
            }
            
            // Update action buttons
            document.querySelectorAll('.action-btn .btn-text').forEach((btn, index) => {
                const texts = [t.shareManifest, t.downloadReading, t.getQRCode];
                if (texts[index]) btn.textContent = texts[index];
            });
        }
        
        // Update footer
        const footerLogoText = document.querySelector('.footer-logo p');
        if (footerLogoText) footerLogoText.textContent = t.cosmicWisdom;
        
        document.querySelectorAll('.footer-links a').forEach((a, index) => {
            const texts = [t.stellarBlog, t.cosmicLibrary, t.contactOracles, t.privacyCovenant];
            if (texts[index]) {
                const icon = a.querySelector('i').cloneNode(true);
                a.innerHTML = `${icon.outerHTML} ${texts[index]}`;
            }
        });
        
        const footerCredits = document.querySelector('.footer-credits p');
        if (footerCredits) {
            footerCredits.innerHTML = `${t.wovenWith} <i class="fas fa-heart" style="color:#60a5fa;"></i> by tarot mystics`;
        }
        
        const copyright = document.querySelector('.copyright');
        if (copyright) {
            copyright.textContent = `© 2023 Arcana Arcanum • ${t.allRights}`;
        }
    }
    
    // Initialize language
    function initLanguage() {
        const savedLang = localStorage.getItem('arcana-language') || 'en';
        setLanguage(savedLang);
        
        document.querySelectorAll('.lang-btn').forEach(btn => {
            btn.addEventListener('click', function() {
                const lang = this.getAttribute('data-lang');
                setLanguage(lang);
            });
        });
    }
    
    // ==================== AUDIO CONTROL ====================
    const bgMusic = document.getElementById('bg-music');
    const btnSound = document.getElementById('btn-sound');
    const muteToggle = document.getElementById('mute-toggle');
    
    if (bgMusic && muteToggle) {
        const icon = muteToggle.querySelector('i');
        const soundText = muteToggle.querySelector('.sound-text');
        
        bgMusic.muted = true;
        bgMusic.volume = 0.6;
        
        if (btnSound) {
            btnSound.volume = 0.4;
        }
        
        bgMusic.play().catch(e => {
            console.log("Audio autoplay prevented. Waiting for user interaction.");
        });
        
        muteToggle.addEventListener('click', function() {
            bgMusic.muted = !bgMusic.muted;
            
            if (bgMusic.muted) {
                icon.className = 'fas fa-volume-mute';
                if (soundText) {
                    soundText.textContent = currentLanguage === 'es' ? 'Activar Sonido' : 
                                          currentLanguage === 'fr' ? 'Activer le Son' :
                                          currentLanguage === 'de' ? 'Ton Aktivieren' : 'Unmute Sound';
                }
            } else {
                icon.className = 'fas fa-volume-up';
                if (soundText) {
                    soundText.textContent = currentLanguage === 'es' ? 'Silenciar' :
                                          currentLanguage === 'fr' ? 'Couper le Son' :
                                          currentLanguage === 'de' ? 'Ton Stummschalten' : 'Mute Sound';
                }
                if (bgMusic.paused) {
                    bgMusic.play().catch(e => console.log("Playback failed:", e));
                }
            }
        });
        
        document.addEventListener('click', function initAudio() {
            if (bgMusic.paused) {
                bgMusic.muted = false;
                bgMusic.play().then(() => {
                    icon.className = 'fas fa-volume-up';
                    if (soundText) {
                        soundText.textContent = currentLanguage === 'es' ? 'Silenciar' :
                                              currentLanguage === 'fr' ? 'Couper le Son' :
                                              currentLanguage === 'de' ? 'Ton Stummschalten' : 'Mute Sound';
                    }
                });
            }
            document.removeEventListener('click', initAudio);
        }, { once: true });
    }
    
    // ==================== BUTTON CLICK SOUND FUNCTION ====================
    function playButtonSound() {
        if (!btnSound) return;
        
        try {
            btnSound.currentTime = 0;
            btnSound.play().catch(e => {
                console.log("Button sound play failed:", e);
            });
        } catch (error) {
            console.log("Error playing button sound:", error);
        }
    }
    
    // ==================== FORM SUBMISSION ====================
    const birthForm = document.getElementById('birth-form');
    const resultsSection = document.getElementById('results');
    const resetBtn = document.getElementById('reset-btn');
    
    if (birthForm) {
        birthForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            playButtonSound();
            
            const birthdate = document.getElementById('birthdate').value;
            
            if (!validateBirthdate(birthdate)) return;
            
            const tarotCard = getTarotCard(birthdate);
            const complementaryCard = getComplementaryCard(tarotCard.key);
            
            createCosmicExplosion();
            updateTarotProfile(tarotCard, complementaryCard, birthdate);
            
            setTimeout(() => {
                if (resultsSection) {
                    resultsSection.style.display = 'block';
                    resultsSection.scrollIntoView({ 
                        behavior: 'smooth', 
                        block: 'start' 
                    });
                }
            }, 800);
        });
    }
    
    // ==================== RESET FUNCTIONALITY ====================
    if (resetBtn) {
        resetBtn.addEventListener('click', function() {
            playButtonSound();
            
            if (resultsSection) {
                resultsSection.style.opacity = '0';
                setTimeout(() => {
                    resultsSection.style.display = 'none';
                    resultsSection.style.opacity = '1';
                    
                    if (birthForm) birthForm.reset();
                    
                    document.querySelector('.portal-section').scrollIntoView({ 
                        behavior: 'smooth' 
                    });
                }, 300);
            }
        });
    }
    
    // ==================== CHECKBOX INTERACTIONS ====================
    const advancedCheckbox = document.getElementById('advanced-insights');
    const moonCheckbox = document.getElementById('moon-phase');
    
    if (advancedCheckbox) {
        advancedCheckbox.addEventListener('change', function() {
            if (this.checked) {
                playButtonSound();
                createSparkleEffect(this.parentElement);
            }
        });
    }
    
    if (moonCheckbox) {
        moonCheckbox.addEventListener('change', function() {
            if (this.checked) {
                playButtonSound();
                createMoonGlow(this.parentElement);
            }
        });
    }
    
    // ==================== CORE FUNCTIONS ====================
    
    // ---------- DATE VALIDATION ----------
    function validateBirthdate(dateString) {
        if (!dateString) {
            showMysticalAlert(
                currentLanguage === 'es' ? 
                'Por favor selecciona tu fecha de llegada mística' : 
                currentLanguage === 'fr' ?
                'Veuillez sélectionner votre date d\'arrivée mystique' :
                currentLanguage === 'de' ?
                'Bitte wählen Sie Ihr mystisches Ankunftsdatum' :
                'Please select your date of mystical arrival', 
                'error'
            );
            return false;
        }
        
        const birthDate = new Date(dateString);
        const today = new Date();
        const minDate = new Date('1900-01-01');
        
        if (birthDate > today) {
            showMysticalAlert(
                currentLanguage === 'es' ?
                'Tu llegada mística no puede ser en el futuro' :
                currentLanguage === 'fr' ?
                'Votre arrivée mystique ne peut pas être dans le futur' :
                currentLanguage === 'de' ?
                'Ihre mystische Ankunft kann nicht in der Zukunft liegen' :
                'Your mystical arrival cannot be in the future',
                'warning'
            );
            return false;
        }
        
        if (birthDate < minDate) {
            showMysticalAlert(
                currentLanguage === 'es' ?
                'Por favor ingresa una fecha después de 1900 para lecturas precisas' :
                currentLanguage === 'fr' ?
                'Veuillez entrer une date après 1900 pour des lectures précises' :
                currentLanguage === 'de' ?
                'Bitte geben Sie ein Datum nach 1900 für genaue Lesungen ein' :
                'Please enter a date after 1900 for accurate readings',
                'warning'
            );
            return false;
        }
        
        const minAgeDate = new Date();
        minAgeDate.setFullYear(minAgeDate.getFullYear() - 5);
        
        if (birthDate > minAgeDate) {
            showMysticalAlert(
                currentLanguage === 'es' ?
                'La alineación mística requiere al menos 5 ciclos solares para una lectura precisa' :
                currentLanguage === 'fr' ?
                'L\'alignement mystique nécessite au moins 5 cycles solaires pour une lecture précise' :
                currentLanguage === 'de' ?
                'Die mystische Ausrichtung erfordert mindestens 5 Sonnenzyklen für eine genaue Lesung' :
                'The mystical alignment requires at least 5 solar cycles for accurate reading',
                'info'
            );
            return false;
        }
        
        return true;
    }
    
    // ---------- GET TAROT CARD ----------
    function getTarotCard(birthdate) {
        const date = new Date(birthdate);
        const day = date.getDate();
        const month = date.getMonth() + 1;
        const year = date.getFullYear();
        
        const cardIndex = (day + month + year) % 22;
        const cardKeys = [
            'fool', 'magician', 'high_priestess', 'empress', 'emperor',
            'hierophant', 'lovers', 'chariot', 'strength', 'hermit',
            'wheel', 'justice', 'hanged', 'death', 'temperance',
            'devil', 'tower', 'star', 'moon', 'sun',
            'judgement', 'world'
        ];
        
        const cardKey = cardKeys[cardIndex];
        
        const cardData = tarotTranslations[currentLanguage] && tarotTranslations[currentLanguage][cardKey] 
            ? tarotTranslations[currentLanguage][cardKey] 
            : tarotTranslations.en[cardKey];
        
        // Get tarot icon
        const icons = {
            'fool': '🃏',
            'magician': '🜁',
            'high_priestess': '🌙',
            'empress': '👑',
            'emperor': '⚜',
            'hierophant': '⛪',
            'lovers': '❤️',
            'chariot': '⚔️',
            'strength': '🦁',
            'hermit': '🕯️',
            'wheel': '🔄',
            'justice': '⚖️',
            'hanged': '🙃',
            'death': '💀',
            'temperance': '⚗️',
            'devil': '😈',
            'tower': '🏰',
            'star': '⭐',
            'moon': '🌙',
            'sun': '☀️',
            'judgement': '📯',
            'world': '🌍'
        };
        
        return {
            key: cardKey,
            name: cardData.name,
            number: cardData.number,
            description: cardData.description,
            traits: cardData.traits,
            element: cardData.element,
            guidance: cardData.guidance,
            reversed: cardData.reversed,
            crystal: cardData.crystal,
            suit: cardData.suit,
            icon: icons[cardKey] || '🃏'
        };
    }
    
    // ---------- GET COMPLEMENTARY CARD ----------
    function getComplementaryCard(mainCardKey) {
        const complementaryMap = {
            'fool': 'world',
            'magician': 'high_priestess',
            'high_priestess': 'magician',
            'empress': 'emperor',
            'emperor': 'empress',
            'hierophant': 'lovers',
            'lovers': 'hierophant',
            'chariot': 'strength',
            'strength': 'chariot',
            'hermit': 'moon',
            'wheel': 'sun',
            'justice': 'star',
            'hanged': 'death',
            'death': 'hanged',
            'temperance': 'devil',
            'devil': 'temperance',
            'tower': 'star',
            'star': 'tower',
            'moon': 'hermit',
            'sun': 'wheel',
            'judgement': 'world',
            'world': 'fool'
        };
        
        const compKey = complementaryMap[mainCardKey];
        const compData = tarotTranslations[currentLanguage] && tarotTranslations[currentLanguage][compKey]
            ? tarotTranslations[currentLanguage][compKey]
            : tarotTranslations.en[compKey];
        
        // Complementary descriptions
        const compDescriptions = {
            en: {
                'fool': "Balances The Fool's spontaneity with The World's completion.",
                'magician': "Balances The Magician's action with The High Priestess's intuition.",
                'high_priestess': "Balances The High Priestess's intuition with The Magician's action.",
                'empress': "Balances The Empress's creativity with The Emperor's structure.",
                'emperor': "Balances The Emperor's structure with The Empress's creativity.",
                'hierophant': "Balances The Hierophant's tradition with The Lovers' connection.",
                'lovers': "Balances The Lovers' connection with The Hierophant's tradition.",
                'chariot': "Balances The Chariot's willpower with Strength's compassion.",
                'strength': "Balances Strength's compassion with The Chariot's willpower.",
                'hermit': "Balances The Hermit's solitude with The Moon's intuition.",
                'wheel': "Balances Wheel of Fortune's change with The Sun's joy.",
                'justice': "Balances Justice's truth with The Star's hope.",
                'hanged': "Balances The Hanged Man's surrender with Death's transformation.",
                'death': "Balances Death's transformation with The Hanged Man's surrender.",
                'temperance': "Balances Temperance's balance with The Devil's shadow.",
                'devil': "Balances The Devil's shadow with Temperance's balance.",
                'tower': "Balances The Tower's destruction with The Star's hope.",
                'star': "Balances The Star's hope with The Tower's revelation.",
                'moon': "Balances The Moon's intuition with The Hermit's wisdom.",
                'sun': "Balances The Sun's joy with Wheel of Fortune's cycles.",
                'judgement': "Balances Judgement's awakening with The World's completion.",
                'world': "Balances The World's completion with The Fool's new beginnings."
            }
        };
        
        const compDescription = compDescriptions[currentLanguage] && compDescriptions[currentLanguage][compKey]
            ? compDescriptions[currentLanguage][compKey]
            : compDescriptions.en[compKey];
        
        return {
            name: compData.name,
            description: compDescription
        };
    }
    
    // ---------- YEAR SIGNIFICANCE ----------
    function getYearSignificance(birthdate) {
        const birthYear = new Date(birthdate).getFullYear();
        const currentYear = new Date().getFullYear();
        const age = currentYear - birthYear;
        
        const cosmicFlair = {
            en: [
                `Born in ${birthYear}, you've completed ${age} journeys around the sun, each leaving a unique imprint on your tarot journey.`,
                `Your ${birthYear} birth year aligns with cosmic cycles of mystical revelation and spiritual awakening in the tarot.`,
                `The tarot cards were whispering ancient secrets during the celestial events of ${birthYear}.`,
                `Your ${age} years have woven a unique tapestry of experiences that shape your tarot destiny.`,
                `The universe prepared special mystical energies for souls arriving in the transformative year of ${birthYear}.`
            ],
            es: [
                `Nacido en ${birthYear}, has completado ${age} viajes alrededor del sol, cada uno dejando una huella única en tu viaje del tarot.`,
                `Tu año de nacimiento ${birthYear} se alinea con ciclos cósmicos de revelación mística y despertar espiritual en el tarot.`,
                `Las cartas del tarot susurraban secretos antiguos durante los eventos celestiales de ${birthYear}.`,
                `Tus ${age} años han tejido un tapiz único de experiencias que dan forma a tu destino del tarot.`,
                `El universo preparó energías místicas especiales para las almas que llegaron en el año transformador de ${birthYear}.`
            ]
        };
        
        const flairs = cosmicFlair[currentLanguage] || cosmicFlair.en;
        const randomFlair = flairs[Math.floor(Math.random() * flairs.length)];
        
        return randomFlair;
    }
    
    // ---------- UPDATE UI WITH RESULTS ----------
    function updateTarotProfile(tarotCard, complementaryCard, birthdate) {
        const elements = {
            'tarot-icon': tarotCard.icon,
            'tarot-name': tarotCard.name,
            'tarot-number': tarotCard.number,
            'tarot-description': tarotCard.description,
            'traits': tarotCard.traits,
            'element': tarotCard.element,
            'daily-insight': tarotCard.guidance,
            'reversed-meaning': tarotCard.reversed,
            'crystal': tarotCard.crystal,
            'complementary-card': complementaryCard.name,
            'complementary-description': complementaryCard.description,
            'year-significance': getYearSignificance(birthdate)
        };
        
        for (const [id, value] of Object.entries(elements)) {
            const element = document.getElementById(id);
            if (element) {
                element.textContent = value;
            }
        }
        
        // Update suit symbol
        const suitSymbol = document.querySelector('.suit-symbol i');
        if (suitSymbol) {
            const suitIcons = {
                'Major Arcana': 'fas fa-crown',
                'Wands': 'fas fa-fire',
                'Cups': 'fas fa-tint',
                'Swords': 'fas fa-crosshairs',
                'Pentacles': 'fas fa-gem'
            };
            suitSymbol.className = suitIcons[tarotCard.suit] || 'fas fa-cards';
        }
        
        animateProfileReveal();
    }
    
    // ==================== VISUAL EFFECTS ====================
    
    // ---------- COSMIC EXPLOSION EFFECT ----------
    function createCosmicExplosion() {
        const colors = ['#1d4ed8', '#60a5fa', '#0d9488', '#3b82f6', '#2563eb'];
        const container = document.querySelector('.portal-form') || document.body;
        
        for (let i = 0; i < 60; i++) {
            setTimeout(() => {
                const particle = document.createElement('div');
                particle.className = 'particle';
                
                const size = Math.random() * 10 + 3;
                const color = colors[Math.floor(Math.random() * colors.length)];
                
                particle.style.cssText = `
                    position: absolute;
                    width: ${size}px;
                    height: ${size}px;
                    background: ${color};
                    border-radius: 50%;
                    pointer-events: none;
                    z-index: 1000;
                    top: 50%;
                    left: 50%;
                    opacity: 0.9;
                    filter: blur(${Math.random() * 2 + 0.5}px);
                `;
                
                container.appendChild(particle);
                
                const angle = Math.random() * Math.PI * 2;
                const speed = Math.random() * 100 + 50;
                const duration = Math.random() * 1 + 0.5;
                
                const animation = particle.animate([
                    { 
                        transform: 'translate(0, 0) scale(1)',
                        opacity: 0.9 
                    },
                    { 
                        transform: `translate(${Math.cos(angle) * speed}px, ${Math.sin(angle) * speed}px) scale(0)`,
                        opacity: 0 
                    }
                ], {
                    duration: duration * 1000,
                    easing: 'cubic-bezier(0.23, 1, 0.32, 1)'
                });
                
                animation.onfinish = () => particle.remove();
            }, i * 10);
        }
    }
    
    // ---------- PROFILE REVEAL ANIMATION ----------
    function animateProfileReveal() {
        const elements = [
            '.card-front',
            '.detail-item:nth-child(1)',
            '.detail-item:nth-child(2)', 
            '.detail-item:nth-child(3)',
            '.detail-item:nth-child(4)',
            '.insight-item:nth-child(1)',
            '.insight-item:nth-child(2)',
            '.insight-item:nth-child(3)',
            '.complementary-card'
        ];
        
        elements.forEach((selector, index) => {
            const element = document.querySelector(selector);
            if (element) {
                element.style.opacity = '0';
                element.style.transform = 'translateY(30px) scale(0.95)';
                
                setTimeout(() => {
                    element.style.transition = 'all 0.8s cubic-bezier(0.23, 1, 0.32, 1)';
                    element.style.opacity = '1';
                    element.style.transform = 'translateY(0) scale(1)';
                }, index * 150);
            }
        });
    }
    
    // ---------- SPARKLE EFFECT ----------
    function createSparkleEffect(element) {
        for (let i = 0; i < 8; i++) {
            setTimeout(() => {
                const sparkle = document.createElement('div');
                sparkle.style.cssText = `
                    position: absolute;
                    width: 6px;
                    height: 6px;
                    background: white;
                    border-radius: 50%;
                    pointer-events: none;
                    z-index: 100;
                    top: ${Math.random() * 100}%;
                    left: ${Math.random() * 100}%;
                    opacity: 0;
                    filter: blur(1px);
                `;
                
                element.appendChild(sparkle);
                
                sparkle.animate([
                    { opacity: 0, transform: 'scale(0) rotate(0deg)' },
                    { opacity: 1, transform: 'scale(1) rotate(180deg)' },
                    { opacity: 0, transform: 'scale(0) rotate(360deg)' }
                ], {
                    duration: 800 + Math.random() * 400,
                    easing: 'ease-out'
                }).onfinish = () => sparkle.remove();
            }, i * 100);
        }
    }
    
    // ---------- MOON GLOW EFFECT ----------
    function createMoonGlow(element) {
        const moonGlow = document.createElement('div');
        moonGlow.style.cssText = `
            position: absolute;
            width: 100%;
            height: 100%;
            background: radial-gradient(circle at center, rgba(255,255,255,0.1) 0%, transparent 70%);
            border-radius: inherit;
            pointer-events: none;
            z-index: 1;
            opacity: 0;
        `;
        
        element.appendChild(moonGlow);
        
        moonGlow.animate([
            { opacity: 0 },
            { opacity: 0.6 },
            { opacity: 0 }
        ], {
            duration: 2000,
            easing: 'ease-in-out'
        }).onfinish = () => moonGlow.remove();
    }
    
    // ==================== ALERT SYSTEM ====================
    
    function showMysticalAlert(message, type = 'info') {
        const existingAlert = document.querySelector('.mystic-alert');
        if (existingAlert) existingAlert.remove();
        
        const alert = document.createElement('div');
        alert.className = `mystic-alert mystic-alert-${type}`;
        
        const icons = {
            error: 'fas fa-exclamation-triangle',
            warning: 'fas fa-moon',
            info: 'fas fa-star',
            success: 'fas fa-crystal-ball'
        };
        
        alert.innerHTML = `
            <i class="${icons[type] || icons.info}"></i>
            <span>${message}</span>
            <i class="fas fa-times close-alert"></i>
        `;
        
        Object.assign(alert.style, {
            position: 'fixed',
            top: '20px',
            right: '20px',
            background: 'rgba(26, 31, 64, 0.95)',
            border: `1px solid ${type === 'error' ? '#ff6b6b' : type === 'warning' ? '#feca57' : 'var(--crystal-border)'}`,
            borderRadius: '12px',
            padding: '18px 25px',
            display: 'flex',
            alignItems: 'center',
            gap: '15px',
            zIndex: '10000',
            backdropFilter: 'blur(10px)',
            boxShadow: '0 10px 30px rgba(0, 0, 0, 0.3)',
            transform: 'translateX(120%)',
            transition: 'transform 0.5s cubic-bezier(0.23, 1, 0.32, 1)',
            maxWidth: '400px',
            color: '#f0e6ff'
        });
        
        document.body.appendChild(alert);
        
        setTimeout(() => {
            alert.style.transform = 'translateX(0)';
        }, 10);
        
        const closeBtn = alert.querySelector('.close-alert');
        closeBtn.addEventListener('click', () => {
            alert.style.transform = 'translateX(120%)';
            setTimeout(() => alert.remove(), 500);
        });
        
        setTimeout(() => {
            if (alert.parentNode) {
                alert.style.transform = 'translateX(120%)';
                setTimeout(() => alert.remove(), 500);
            }
        }, 5000);
    }
    
    // ==================== SHARE, DOWNLOAD & QR CODE ====================
    
    function shareManifest() {
        playButtonSound();
        
        const tarotName = document.getElementById('tarot-name').textContent;
        const tarotIcon = document.getElementById('tarot-icon').textContent;
        const traits = document.getElementById('traits').textContent;
        
        const shareText = currentLanguage === 'es' ?
            `🌟 Mi Carta del Tarot de Arcana Arcanum 🌟\n\n${tarotIcon} ${tarotName}\n✨ ${traits}\n\nDescubre tu carta del tarot en: ${window.location.href}` :
            currentLanguage === 'fr' ?
            `🌟 Ma Carte de Tarot d'Arcana Arcanum 🌟\n\n${tarotIcon} ${tarotName}\n✨ ${traits}\n\nDécouvrez votre carte de tarot sur : ${window.location.href}` :
            currentLanguage === 'de' ?
            `🌟 Meine Tarot-Karte von Arcana Arcanum 🌟\n\n${tarotIcon} ${tarotName}\n✨ ${traits}\n\nEntdecken Sie Ihre Tarot-Karte unter: ${window.location.href}` :
            `🌟 My Tarot Card from Arcana Arcanum 🌟\n\n${tarotIcon} ${tarotName}\n✨ ${traits}\n\nDiscover your tarot card at: ${window.location.href}`;
        
        if (navigator.share) {
            navigator.share({
                title: currentLanguage === 'es' ? 'Mi Carta del Tarot - Arcana Arcanum' :
                      currentLanguage === 'fr' ? 'Ma Carte de Tarot - Arcana Arcanum' :
                      currentLanguage === 'de' ? 'Meine Tarot-Karte - Arcana Arcanum' : 'My Tarot Card - Arcana Arcanum',
                text: shareText,
                url: window.location.href
            }).then(() => {
                showMysticalAlert(
                    currentLanguage === 'es' ? 
                    '¡Carta del tarot compartida a través de las dimensiones!' :
                    currentLanguage === 'fr' ?
                    'Carte de tarot partagée à travers les dimensions !' :
                    currentLanguage === 'de' ?
                    'Tarot-Karte über die Dimensionen geteilt!' :
                    'Tarot card shared across dimensions!',
                    'success'
                );
            }).catch(err => {
                console.log('Error sharing:', err);
                copyToClipboard(shareText);
            });
        } else {
            copyToClipboard(shareText);
        }
    }
    
    function downloadReading() {
        playButtonSound();
        
        const results = collectReadingData();
        const text = formatReadingForDownload(results);
        const blob = new Blob([text], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        
        const a = document.createElement('a');
        const now = new Date();
        const dateStr = now.toISOString().split('T')[0];
        a.href = url;
        a.download = `Arcana-Arcanum-Tarot-Card-${dateStr}.txt`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        
        showMysticalAlert(
            currentLanguage === 'es' ?
            '¡Carta del tarot descargada a tu dispositivo!' :
            currentLanguage === 'fr' ?
            'Carte de tarot téléchargée sur votre appareil !' :
            currentLanguage === 'de' ?
            'Tarot-Karte auf Ihr Gerät heruntergeladen!' :
            'Tarot card downloaded to your device!',
            'success'
        );
    }
    
    function collectReadingData() {
        return {
            tarotName: document.getElementById('tarot-name').textContent,
            tarotIcon: document.getElementById('tarot-icon').textContent,
            tarotNumber: document.getElementById('tarot-number').textContent,
            tarotDescription: document.getElementById('tarot-description').textContent,
            traits: document.getElementById('traits').textContent,
            element: document.getElementById('element').textContent,
            dailyInsight: document.getElementById('daily-insight').textContent,
            reversedMeaning: document.getElementById('reversed-meaning').textContent,
            crystal: document.getElementById('crystal').textContent,
            complementaryCard: document.getElementById('complementary-card').textContent,
            complementaryDescription: document.getElementById('complementary-description').textContent,
            yearSignificance: document.getElementById('year-significance').textContent,
            generatedAt: new Date().toLocaleString(),
            language: currentLanguage
        };
    }
    
    function formatReadingForDownload(data) {
        const titles = {
            en: {
                title: "ARCANA ARCANUM - TAROT CARD READING",
                generated: "GENERATED",
                essential: "CARD MEANING",
                elements: "ELEMENT & PLANET",
                guidance: "GUIDANCE",
                reversed: "REVERSED MEANING",
                crystal: "RESONANT CRYSTAL",
                complementary: "COMPLEMENTARY CARD",
                lifePath: "LIFE PATH",
                footer: "Arcana Arcanum - Where Cards Reveal Secrets"
            },
            es: {
                title: "ARCANA ARCANUM - LECTURA DE CARTA DE TAROT",
                generated: "GENERADO",
                essential: "SIGNIFICADO DE CARTA",
                elements: "ELEMENTO Y PLANETA",
                guidance: "GUÍA",
                reversed: "SIGNIFICADO INVERTIDO",
                crystal: "CRISTAL RESONANTE",
                complementary: "CARTA COMPLEMENTARIA",
                lifePath: "CAMINO DE VIDA",
                footer: "Arcana Arcanum - Donde las Cartas Revelan Secretos"
            }
        };
        
        const t = titles[data.language] || titles.en;
        
        return `╔═══════════════════════════════════════╗
║    ${t.title}     ║
╚═══════════════════════════════════════╝

🌌 ${t.generated}: ${data.generatedAt}

${data.tarotIcon} ${data.tarotName} 
${data.tarotNumber}
"${data.tarotDescription}"

🌟 ${t.essential}:
${data.traits}

⚡ ${t.elements}:
${data.element}

🌙 ${t.guidance}:
${data.dailyInsight}

🔮 ${t.reversed}:
${data.reversedMeaning}

💎 ${t.crystal}:
${data.crystal}

✨ ${t.complementary}: ${data.complementaryCard}
${data.complementaryDescription}

📜 ${t.lifePath}:
${data.yearSignificance}

─・─・─・─・─・─・─・─・─・─・─

🃏 ${t.footer}
🔗 ${window.location.href}
`;
    }
    
    function showQRCode() {
        playButtonSound();
        
        const tarotData = collectReadingData();
        const qrContent = `ARCANA ARCANUM - TAROT CARD

${tarotData.tarotIcon} ${tarotData.tarotName}
${tarotData.tarotNumber}
"${tarotData.tarotDescription}"

Generated: ${tarotData.generatedAt}
Language: ${currentLanguage}

View at: ${window.location.href}`;

        const qrModal = createQRModal();
        document.body.appendChild(qrModal);
        
        const qrContainer = document.getElementById('qrcode-canvas');
        qrContainer.innerHTML = '';
        
        const canvas = document.createElement('canvas');
        qrContainer.appendChild(canvas);
        
        try {
            QRCode.toCanvas(canvas, qrContent, {
                width: 200,
                margin: 1,
                color: {
                    dark: '#0a0f2b',
                    light: '#FFFFFF'
                },
                errorCorrectionLevel: 'H'
            }, function(error) {
                if (error) {
                    console.error('QR Code generation failed:', error);
                    generateSimpleQR(qrContainer, window.location.href);
                }
            });
        } catch (error) {
            console.error('QR Code error:', error);
            generateSimpleQR(qrContainer, window.location.href);
        }
        
        setTimeout(() => {
            qrModal.style.display = 'block';
            setTimeout(() => {
                qrModal.style.opacity = '1';
                qrModal.querySelector('.qr-modal-content').style.transform = 'translate(-50%, -50%) scale(1)';
            }, 10);
        }, 100);
    }
    
    function createQRModal() {
        const modal = document.createElement('div');
        modal.className = 'qr-modal';
        modal.style.cssText = `display: none; opacity: 0; transition: opacity 0.3s ease;`;
        
        const qrTitle = currentLanguage === 'es' ? 'QR DE CARTA DE TAROT' : 
                       currentLanguage === 'fr' ? 'QR DE CARTE DE TAROT' :
                       currentLanguage === 'de' ? 'TAROT-KARTEN QR' : 'TAROT CARD QR';
        const qrDesc = currentLanguage === 'es' ? 
            'Escanea para guardar tu carta del tarot entre dimensiones' : 
            currentLanguage === 'fr' ?
            'Scannez pour sauvegarder votre carte de tarot entre les dimensions' :
            currentLanguage === 'de' ?
            'Scannen Sie, um Ihre Tarot-Karte zwischen den Dimensionen zu speichern' :
            'Scan to save your tarot card across dimensions';
        
        modal.innerHTML = `
            <div class="qr-modal-content tarot-card">
                <div class="qr-modal-header">
                    <h3><i class="fas fa-qrcode"></i> ${qrTitle}</h3>
                    <button class="close-qr-modal"><i class="fas fa-times"></i></button>
                </div>
                <div class="qr-modal-body">
                    <p class="qr-description">${qrDesc}</p>
                    
                    <div class="qr-code-display">
                        <div id="qrcode-canvas" class="qr-code-wrapper"></div>
                        <div class="qr-overlay">
                            <div class="center-logo">
                                <i class="fas fa-tarot-card"></i>
                            </div>
                        </div>
                    </div>
                    
                    <div class="qr-info">
                        <p><i class="fas fa-info-circle"></i> ${currentLanguage === 'es' ? 'Contiene tu carta del tarot completa' : currentLanguage === 'fr' ? 'Contient votre carte de tarot complète' : currentLanguage === 'de' ? 'Enthält Ihre vollständige Tarot-Karte' : 'Contains your complete tarot card'}</p>
                        <p><i class="fas fa-mobile-alt"></i> ${currentLanguage === 'es' ? 'Escanea con cualquier aplicación lectora QR' : currentLanguage === 'fr' ? 'Scannez avec n\'importe quelle application de lecture QR' : currentLanguage === 'de' ? 'Scannen Sie mit jeder QR-Lese-App' : 'Scan with any QR reader app'}</p>
                    </div>
                    
                    <div class="qr-footer">
                        <button class="crystal-btn qr-action-btn" id="download-qr">
                            <i class="fas fa-download"></i> ${currentLanguage === 'es' ? 'DESCARGAR QR' : currentLanguage === 'fr' ? 'TÉLÉCHARGER QR' : currentLanguage === 'de' ? 'QR HERUNTERLADEN' : 'DOWNLOAD QR'}
                        </button>
                        <button class="crystal-btn qr-action-btn" id="copy-qr-link">
                            <i class="fas fa-copy"></i> ${currentLanguage === 'es' ? 'COPIAR ENLACE' : currentLanguage === 'fr' ? 'COPIER LE LIEN' : currentLanguage === 'de' ? 'LINK KOPIEREN' : 'COPY LINK'}
                        </button>
                    </div>
                </div>
            </div>
        `;
        
        modal.querySelector('.close-qr-modal').addEventListener('click', () => closeQRModal(modal));
        modal.addEventListener('click', (e) => { if (e.target === modal) closeQRModal(modal); });
        modal.querySelector('#download-qr').addEventListener('click', () => { playButtonSound(); downloadQRCode(); });
        modal.querySelector('#copy-qr-link').addEventListener('click', () => { playButtonSound(); copyToClipboard(window.location.href); });
        
        return modal;
    }
    
    function generateSimpleQR(container, text) {
        container.innerHTML = '';
        const canvas = document.createElement('canvas');
        canvas.width = 256;
        canvas.height = 256;
        container.appendChild(canvas);
        const ctx = canvas.getContext('2d');
        ctx.fillStyle = '#0a0f2b';
        ctx.fillRect(0, 0, 256, 256);
        ctx.fillStyle = '#60a5fa';
        const size = 8;
        const data = text;
        for (let i = 0; i < data.length; i++) {
            const charCode = data.charCodeAt(i);
            const x = (i % 16) * size * 2 + size;
            const y = Math.floor(i / 16) * size * 2 + size;
            if (charCode % 2 === 0) {
                ctx.fillRect(x, y, size, size);
                ctx.fillRect(x + size * 16, y, size, size);
                ctx.fillRect(x, y + size * 16, size, size);
            }
        }
        ctx.fillStyle = '#2563eb';
        ctx.fillRect(size, size, size * 7, size * 7);
        ctx.fillRect(size * 17, size, size * 7, size * 7);
        ctx.fillRect(size, size * 17, size * 7, size * 7);
        ctx.fillStyle = '#fff';
        ctx.beginPath();
        ctx.arc(128, 128, 15, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#1d4ed8';
        ctx.beginPath();
        ctx.arc(128, 128, 10, 0, Math.PI * 2);
        ctx.fill();
    }
    
    function downloadQRCode() {
        const canvas = document.querySelector('.qr-modal canvas');
        if (canvas) {
            const link = document.createElement('a');
            const now = new Date();
            const tarotName = document.getElementById('tarot-name').textContent.replace(/\s+/g, '-');
            link.download = `Arcana-Arcanum-${tarotName}-Card-QR.png`;
            const highQualityCanvas = document.createElement('canvas');
            highQualityCanvas.width = 400;
            highQualityCanvas.height = 400;
            const ctx = highQualityCanvas.getContext('2d');
            ctx.fillStyle = '#FFFFFF';
            ctx.fillRect(0, 0, 400, 400);
            ctx.drawImage(canvas, 100, 100, 200, 200);
            ctx.fillStyle = '#1d4ed8';
            ctx.beginPath();
            ctx.arc(200, 200, 30, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#60a5fa';
            ctx.beginPath();
            ctx.arc(200, 200, 20, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#FFFFFF';
            ctx.font = 'bold 24px Arial';
            ctx.textAlign = 'center';
            ctx.fillText('🃏', 200, 210);
            ctx.fillStyle = '#0a0f2b';
            ctx.font = '14px Arial';
            ctx.textAlign = 'center';
            ctx.fillText('Arcana Arcanum', 200, 350);
            link.href = highQualityCanvas.toDataURL('image/png');
            link.click();
            showMysticalAlert(
                currentLanguage === 'es' ? 
                '¡QR de carta del tarot descargado!' : 
                currentLanguage === 'fr' ?
                'QR de carte de tarot téléchargé !' :
                currentLanguage === 'de' ?
                'Tarot-Karten QR heruntergeladen!' :
                'Tarot Card QR downloaded!',
                'success'
            );
        }
    }
    
    function closeQRModal(modal) {
        modal.style.opacity = '0';
        modal.querySelector('.qr-modal-content').style.transform = 'translate(-50%, -50%) scale(0.8)';
        setTimeout(() => modal.remove(), 300);
    }
    
    function copyToClipboard(text) {
        navigator.clipboard.writeText(text).then(() => {
            showMysticalAlert(
                currentLanguage === 'es' ?
                '¡Copiado al portapapeles! Compártelo con el cosmos.' :
                currentLanguage === 'fr' ?
                'Copié dans le presse-papiers ! Partagez-le avec le cosmos.' :
                currentLanguage === 'de' ?
                'In die Zwischenablage kopiert! Teilen Sie es mit dem Kosmos.' :
                'Copied to clipboard! Share it with the cosmos.',
                'success'
            );
        }).catch(err => {
            const textArea = document.createElement('textarea');
            textArea.value = text;
            document.body.appendChild(textArea);
            textArea.select();
            document.execCommand('copy');
            document.body.removeChild(textArea);
            showMysticalAlert(
                currentLanguage === 'es' ?
                '¡Copiado al portapapeles! Compártelo con el cosmos.' :
                currentLanguage === 'fr' ?
                'Copié dans le presse-papiers ! Partagez-le avec le cosmos.' :
                currentLanguage === 'de' ?
                'In die Zwischenablage kopiert! Teilen Sie es mit dem Kosmos.' :
                'Copied to clipboard! Share it with the cosmos.',
                'success'
            );
        });
    }
    
    // Initialize button events
    function initActionButtons() {
        document.querySelectorAll('.action-btn').forEach((btn, index) => {
            btn.addEventListener('click', function() {
                playButtonSound();
                switch(index) {
                    case 0: shareManifest(); break;
                    case 1: downloadReading(); break;
                    case 2: showQRCode(); break;
                }
            });
        });
    }
    
    // ==================== INITIALIZATION ====================
    
    // Initialize language system
    initLanguage();
    
    // Welcome message
    setTimeout(() => {
        showMysticalAlert(
            currentLanguage === 'es' ?
            'Bienvenido a Arcana Arcanum. Las cartas esperan tu consulta.' :
            currentLanguage === 'fr' ?
            'Bienvenue à Arcana Arcanum. Les cartes attendent votre question.' :
            currentLanguage === 'de' ?
            'Willkommen bei Arcana Arcanum. Die Karten warten auf Ihre Anfrage.' :
            'Welcome to Arcana Arcanum. The cards await your query.',
            'info'
        );
    }, 1500);
    
    // Initialize action buttons
    initActionButtons();
    
    console.log('✨ Tarot portal with complete multi-language support initialized! ✨');
});

const tarotWisdomTranslations = {
    en: {
        understandingCard: "Understanding Your Tarot Card",
        cardMirror: "Your tarot card is a mirror reflecting your soul's journey. Each card in the 78-card deck carries ancient wisdom passed down through centuries of mystics and spiritual guides.",
        reflectJournal: "Reflect & Journal",
        reflectDesc: "Meditate on your card's symbolism. How does its meaning relate to your current life situation?",
        reversedEnergy: "Reversed Energy",
        reversedDesc: "Reversed cards often indicate blocked energy or internalized lessons needing attention.",
        trustIntuition: "Trust Your Intuition",
        trustDesc: "The cards guide you, but you hold the power. Trust your inner wisdom above all.",
        cardsGuide: "Remember: Tarot offers perspectives, not predictions. You shape your own destiny."
    },
    es: {
        understandingCard: "Comprendiendo Tu Carta del Tarot",
        cardMirror: "Tu carta del tarot es un espejo que refleja el viaje de tu alma. Cada carta en el mazo de 78 cartas lleva sabiduría antigua transmitida a través de siglos de místicos y guías espirituales.",
        reflectJournal: "Reflexiona y Escribe",
        reflectDesc: "Medita sobre el simbolismo de tu carta. ¿Cómo se relaciona su significado con tu situación de vida actual?",
        reversedEnergy: "Energía Invertida",
        reversedDesc: "Las cartas invertidas a menudo indican energía bloqueada o lecciones internalizadas que necesitan atención.",
        trustIntuition: "Confía en Tu Intuición",
        trustDesc: "Las cartas te guían, pero tú tienes el poder. Confía en tu sabiduría interior por encima de todo.",
        cardsGuide: "Recuerda: El Tarot ofrece perspectivas, no predicciones. Tú moldeas tu propio destino."
    },
    fr: {
        understandingCard: "Comprendre Votre Carte de Tarot",
        cardMirror: "Votre carte de tarot est un miroir reflétant le voyage de votre âme. Chaque carte du jeu de 78 cartes porte une sagesse ancienne transmise à travers des siècles de mystiques et de guides spirituels.",
        reflectJournal: "Réfléchir et Écrire",
        reflectDesc: "Méditez sur le symbolisme de votre carte. Comment sa signification se rapporte-t-elle à votre situation de vie actuelle?",
        reversedEnergy: "Énergie Inversée",
        reversedDesc: "Les cartes inversées indiquent souvent une énergie bloquée ou des leçons intériorisées nécessitant attention.",
        trustIntuition: "Faites Confiance à Votre Intuition",
        trustDesc: "Les cartes vous guident, mais vous détenez le pouvoir. Faites confiance à votre sagesse intérieure avant tout.",
        cardsGuide: "Rappelez-vous: Le Tarot offre des perspectives, pas des prédictions. Vous façonnez votre propre destin."
    },
    de: {
        understandingCard: "Verstehen Sie Ihre Tarot-Karte",
        cardMirror: "Ihre Tarot-Karte ist ein Spiegel, der die Reise Ihrer Seele reflektiert. Jede Karte im 78-Karten-Deck trägt alte Weisheit, die über Jahrhunderte von Mystikern und spirituellen Führern weitergegeben wurde.",
        reflectJournal: "Reflektieren und Schreiben",
        reflectDesc: "Meditieren Sie über die Symbolik Ihrer Karte. Wie bezieht sich ihre Bedeutung auf Ihre aktuelle Lebenssituation?",
        reversedEnergy: "Umgekehrte Energie",
        reversedDesc: "Umgekehrte Karten weisen oft auf blockierte Energie oder internalisierte Lektionen hin, die Aufmerksamkeit benötigen.",
        trustIntuition: "Vertrauen Sie Ihrer Intuition",
        trustDesc: "Die Karten leiten Sie, aber Sie haben die Macht. Vertrauen Sie vor allem Ihrer inneren Weisheit.",
        cardsGuide: "Denken Sie daran: Tarot bietet Perspektiven, keine Vorhersagen. Sie gestalten Ihr eigenes Schicksal."
    }
};

// Update the existing updatePageContent() function to include wisdom translations
function updateTarotWisdomContent() {
    const t = tarotWisdomTranslations[currentLanguage];
    
    document.querySelectorAll('[data-translate]').forEach(element => {
        const key = element.getAttribute('data-translate');
        if (t[key]) {
            element.textContent = t[key];
        }
    });
}

// ==============================================
// END OF ARCANA ARCANUM SCRIPT
// ==============================================