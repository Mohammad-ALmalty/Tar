// Art Nouveau Tarot - Main JavaScript File

// Tarot Card Data
const tarotCards = {
    major: [
        {
            id: 'fool',
            name: 'The Fool',
            image: 'resources/cards/major/fool.png',
            keywords: ['innocence', 'new beginnings', 'free spirit', 'potential'],
            upright: {
                meaning: 'The Fool represents the beginning of a spiritual journey and new experiences. You are filled with wonder, excitement, and a sense of adventure. This card encourages you to embrace the unknown with open arms and trust in the universe.',
                love: 'New romantic beginnings, spontaneous connections, or taking a leap of faith in love.',
                career: 'New job opportunities, career changes, or starting your own venture.',
                advice: 'Take that leap of faith. Trust your instincts and embrace new opportunities.'
            },
            reversed: {
                meaning: 'You may be holding back due to fear or uncertainty. Recklessness or poor judgment could lead to missed opportunities. It\'s time to ground yourself and think before acting.',
                love: 'Fear of commitment, missed romantic opportunities, or being taken advantage of.',
                career: 'Missed opportunities, poor planning, or fear of taking career risks.',
                advice: 'Consider the consequences of your actions. Don\'t let fear hold you back, but proceed with wisdom.'
            }
        },
        {
            id: 'magician',
            name: 'The Magician',
            image: 'resources/cards/major/magician.png',
            keywords: ['willpower', 'desire', 'creation', 'manifestation'],
            upright: {
                meaning: 'The Magician represents your ability to manifest your desires through willpower and focused intention. You have all the tools you need to succeed and the power to make your dreams reality.',
                love: 'Attraction, charisma, and the power to manifest the relationship you desire.',
                career: 'Leadership, entrepreneurial success, and the ability to create opportunities.',
                advice: 'Focus your will and take action. You have the power to create your reality.'
            },
            reversed: {
                meaning: 'You may be feeling powerless or misusing your abilities. Manipulation, deception, or lack of focus could be blocking your manifestation powers.',
                love: 'Manipulation in relationships, lack of authenticity, or misusing personal charm.',
                career: 'Missed opportunities, lack of direction, or unethical business practices.',
                advice: 'Reclaim your personal power. Use your abilities ethically and stay focused on your goals.'
            }
        },
        {
            id: 'high_priestess',
            name: 'The High Priestess',
            image: 'resources/cards/major/high_priestess.png',
            keywords: ['intuitive', 'unconscious', 'inner voice', 'mystery'],
            upright: {
                meaning: 'The High Priestess calls you to trust your intuition and inner wisdom. Secrets may be revealed, and your psychic abilities are heightened. Listen to your inner voice and pay attention to your dreams.',
                love: 'Intuitive connections, hidden feelings, or spiritual bonds in relationships.',
                career: 'Intuitive decision-making, hidden opportunities, or working behind the scenes.',
                advice: 'Trust your intuition. Look beyond the surface and listen to your inner wisdom.'
            },
            reversed: {
                meaning: 'You may be ignoring your intuition or feeling disconnected from your inner wisdom. Secrets, lack of self-trust, or repressed emotions could be blocking your spiritual growth.',
                love: 'Ignoring red flags, hidden relationship issues, or lack of emotional connection.',
                career: 'Poor intuition in decisions, ignoring gut feelings, or lack of inner guidance.',
                advice: 'Reconnect with your intuition. Don\'t ignore your inner voice or red flags.'
            }
        },
        {
            id: 'empress',
            name: 'The Empress',
            image: 'resources/cards/major/empress.png',
            keywords: ['motherhood', 'fertility', 'nature', 'abundance'],
            upright: {
                meaning: 'The Empress represents fertility, creativity, and abundance in all areas of life. You are in a period of growth, nurturing, and manifestation. Embrace your creative powers and connect with nature.',
                love: 'Nurturing relationships, fertility, deep emotional connections, and maternal love.',
                career: 'Creative projects, business growth, nurturing leadership, and abundant opportunities.',
                advice: 'Nurture your creations and relationships. Connect with nature and embrace abundance.'
            },
            reversed: {
                meaning: 'You may be experiencing creative blocks, dependency issues, or neglecting self-care. Smothering behavior or emptiness could be present in your life.',
                love: 'Dependency in relationships, smothering behavior, or creative blocks in love.',
                career: 'Creative blocks, lack of growth, or neglecting your professional development.',
                advice: 'Focus on self-care and creative expression. Avoid smothering others or becoming too dependent.'
            }
        },
        {
            id: 'strength',
            name: 'Strength',
            image: 'resources/cards/major/strength.png',
            keywords: ['courage', 'patience', 'compassion', 'inner strength'],
            upright: {
                meaning: 'Strength reminds you that true power comes from within. Through compassion, patience, and gentle persistence, you can overcome any challenge. Your inner strength is your greatest asset.',
                love: 'Gentle strength in relationships, patience with partners, and compassionate love.',
                career: 'Patient leadership, gentle persuasion, and inner strength in professional challenges.',
                advice: 'Lead with compassion and patience. Your gentle strength is more powerful than force.'
            },
            reversed: {
                meaning: 'You may be feeling weak, impatient, or lacking self-confidence. Inner doubts, anger, or lack of self-control could be undermining your strength.',
                love: 'Weakness in relationships, lack of confidence, or impatience with loved ones.',
                career: 'Lack of professional confidence, impatience with projects, or self-doubt.',
                advice: 'Build your inner strength and confidence. Practice patience and self-compassion.'
            }
        },
        {
            id: 'hermit',
            name: 'The Hermit',
            image: 'resources/cards/major/hermit.png',
            keywords: ['soul searching', 'introspection', 'guidance', 'wisdom'],
            upright: {
                meaning: 'The Hermit calls you to seek wisdom through introspection and soul searching. This is a time for reflection, meditation, and seeking inner guidance. Trust your inner light to illuminate the path ahead.',
                love: 'Soul searching in relationships, seeking deeper meaning, or time alone for reflection.',
                career: 'Career soul searching, seeking meaningful work, or professional introspection.',
                advice: 'Take time for introspection. Seek wisdom within and trust your inner guidance.'
            },
            reversed: {
                meaning: 'You may be isolating yourself too much or refusing to seek guidance. Stubbornness, loneliness, or ignoring wise counsel could be blocking your growth.',
                love: 'Isolation in relationships, refusing advice, or loneliness in love.',
                career: 'Professional isolation, ignoring mentorship, or refusing guidance.',
                advice: 'Seek wise counsel and connection. Don\'t isolate yourself or refuse help.'
            }
        }
    ],
    minor: [
        {
            id: 'ace_of_cups',
            name: 'Ace of Cups',
            suit: 'Cups',
            image: 'resources/cards/minor/ace_of_cups.png',
            keywords: ['new feelings', 'love', 'intuition', 'spirituality'],
            upright: {
                meaning: 'New emotional beginnings, love, and spiritual insights are flowing into your life. Your heart is open to receive love, joy, and emotional fulfillment.',
                love: 'New love, emotional openness, or deepening of existing relationships.',
                career: 'Emotional fulfillment in work, creative inspiration, or intuitive insights.',
                advice: 'Open your heart to love and new emotional experiences.'
            },
            reversed: {
                meaning: 'Emotional blocks, repressed feelings, or missed emotional opportunities. You may be closing yourself off from love or intuitive guidance.',
                love: 'Emotional unavailability, blocked feelings, or missed romantic opportunities.',
                career: 'Lack of creative inspiration, emotional dissatisfaction, or blocked intuition.',
                advice: 'Address emotional blocks and open yourself to love and intuition.'
            }
        },
        {
            id: 'two_of_cups',
            name: 'Two of Cups',
            suit: 'Cups',
            image: 'resources/cards/minor/two_of_cups.png',
            keywords: ['partnership', 'connection', 'balance', 'unity'],
            upright: {
                meaning: 'A meaningful partnership or connection is forming in your life. This could be romantic, business, or spiritual - mutual respect and harmony prevail.',
                love: 'Romantic partnership, soulmate connection, or harmonious relationship.',
                career: 'Successful business partnership, teamwork, or collaborative projects.',
                advice: 'Nurture your partnerships and seek harmonious connections.'
            },
            reversed: {
                meaning: 'Imbalance in relationships, broken partnerships, or communication issues. Misunderstandings or lack of harmony may be present.',
                love: 'Relationship imbalance, breakup, or communication problems in love.',
                career: 'Partnership conflicts, team dysfunction, or collaborative issues.',
                advice: 'Address relationship imbalances and work on communication.'
            }
        },
        {
            id: 'ace_of_wands',
            name: 'Ace of Wands',
            suit: 'Wands',
            image: 'resources/cards/minor/ace_of_wands.png',
            keywords: ['new inspiration', 'creativity', 'potential', 'growth'],
            upright: {
                meaning: 'A spark of creative inspiration and new energy is emerging. This is a time of great potential and exciting beginnings in creative or passionate pursuits.',
                love: 'New romantic passion, creative expression in relationships, or sexual energy.',
                career: 'Creative projects, new business ventures, or passionate career direction.',
                advice: 'Act on your creative inspirations and embrace new opportunities.'
            },
            reversed: {
                meaning: 'Creative blocks, delayed inspiration, or missed opportunities. You may be experiencing a lack of motivation or direction.',
                love: 'Lack of passion, creative blocks in relationships, or sexual frustration.',
                career: 'Creative stagnation, lack of motivation, or missed professional opportunities.',
                advice: 'Find what blocks your creativity and reignite your passion.'
            }
        },
        {
            id: 'three_of_wands',
            name: 'Three of Wands',
            suit: 'Wands',
            image: 'resources/cards/minor/three_of_wands.png',
            keywords: ['expansion', 'foresight', 'progress', 'exploration'],
            upright: {
                meaning: 'Your plans are expanding and progress is being made. Look ahead with confidence as your ventures show promise and opportunities for growth.',
                love: 'Relationship expansion, planning for the future together, or exploring new romantic possibilities.',
                career: 'Business expansion, career growth, or successful long-term planning.',
                advice: 'Look to the future with confidence and expand your horizons.'
            },
            reversed: {
                meaning: 'Delays in progress, lack of foresight, or missed opportunities. You may need to reassess your plans or approach.',
                love: 'Relationship stagnation, lack of future planning, or missed romantic opportunities.',
                career: 'Career delays, poor planning, or missed business opportunities.',
                advice: 'Reassess your plans and be patient with delays.'
            }
        },
        {
            id: 'ace_of_swords',
            name: 'Ace of Swords',
            suit: 'Swords',
            image: 'resources/cards/minor/ace_of_swords.png',
            keywords: ['clarity', 'truth', 'justice', 'intellect'],
            upright: {
                meaning: 'Mental clarity and breakthrough insights are available to you. This is a time of clear thinking, truth, and intellectual power.',
                love: 'Mental clarity in relationships, honest communication, or intellectual connection.',
                career: 'Clear thinking, strategic planning, or intellectual breakthroughs in work.',
                advice: 'Seek truth and clarity. Use your intellect to cut through confusion.'
            },
            reversed: {
                meaning: 'Confusion, lack of clarity, or clouded judgment. You may be experiencing mental blocks or avoiding the truth.',
                love: 'Miscommunication, unclear relationship dynamics, or avoiding difficult truths.',
                career: 'Confusion at work, poor decision-making, or lack of mental clarity.',
                advice: 'Seek clarity and truth. Don\'t avoid difficult realities.'
            }
        },
        {
            id: 'queen_of_swords',
            name: 'Queen of Swords',
            suit: 'Swords',
            image: 'resources/cards/minor/queen_of_swords.png',
            keywords: ['independence', 'clear thinking', 'perception', 'honesty'],
            upright: {
                meaning: 'The Queen of Swords represents independent thinking, clear perception, and honest communication. Trust your intellect and speak your truth.',
                love: 'Independent approach to relationships, clear communication, or intellectual honesty.',
                career: 'Independent thinking, clear communication at work, or honest leadership.',
                advice: 'Think independently and communicate honestly. Trust your intellect.'
            },
            reversed: {
                meaning: 'Overly critical thinking, harsh communication, or emotional coldness. You may be cutting yourself off from emotional connection.',
                love: 'Harsh communication in relationships, emotional coldness, or being overly critical.',
                career: 'Harsh criticism at work, poor communication, or alienating others with intellect.',
                advice: 'Soften your approach and consider the emotional impact of your words.'
            }
        },
        {
            id: 'ace_of_pentacles',
            name: 'Ace of Pentacles',
            suit: 'Pentacles',
            image: 'resources/cards/minor/ace_of_pentacles.png',
            keywords: ['new opportunity', 'abundance', 'prosperity', 'manifestation'],
            upright: {
                meaning: 'A new opportunity for financial or material abundance is presenting itself. This is a time of prosperity and manifestation in the physical world.',
                love: 'Stable relationship foundations, material security in love, or prosperous partnerships.',
                career: 'New job opportunities, financial abundance, or successful business ventures.',
                advice: 'Seize opportunities for abundance and manifest your material goals.'
            },
            reversed: {
                meaning: 'Missed financial opportunities, lack of abundance, or poor manifestation. You may be blocking prosperity through limiting beliefs.',
                love: 'Financial stress in relationships, lack of material security, or missed opportunities.',
                career: 'Missed job opportunities, financial loss, or lack of material progress.',
                advice: 'Address limiting beliefs about abundance and seize opportunities.'
            }
        },
        {
            id: 'king_of_pentacles',
            name: 'King of Pentacles',
            suit: 'Pentacles',
            image: 'resources/cards/minor/king_of_pentacles.png',
            keywords: ['wealth', 'business success', 'leadership', 'abundance'],
            upright: {
                meaning: 'The King of Pentacles represents material success, financial abundance, and masterful leadership in business matters. You have achieved stability and prosperity.',
                love: 'Stable, secure relationships, providing for loved ones, or successful family life.',
                career: 'Business success, financial leadership, or mastery in your professional field.',
                advice: 'Use your resources wisely and lead with both prosperity and generosity.'
            },
            reversed: {
                meaning: 'Material obsession, greed, or poor financial management. You may be too focused on wealth or mismanaging resources.',
                love: 'Materialism in relationships, being controlling with resources, or financial conflicts.',
                career: 'Poor financial decisions, greed in business, or materialistic work approaches.',
                advice: 'Balance material pursuits with spiritual values and generous leadership.'
            }
        }
    ]
};

// Application State
let currentReading = [];
let readingHistory = JSON.parse(localStorage.getItem('tarotHistory')) || [];

// DOM Elements
const startReadingBtn = document.getElementById('start-reading');
const singleCardBtn = document.getElementById('single-card-btn');
const threeCardBtn = document.getElementById('three-card-btn');
const cardDisplay = document.getElementById('card-display');
const interpretation = document.getElementById('interpretation');
const newReadingBtn = document.getElementById('new-reading');
const modal = document.getElementById('interpretation-modal');
const closeModal = document.getElementById('close-modal');

// Initialize Application
document.addEventListener('DOMContentLoaded', function() {
    initializeParticles();
    initializeTypewriter();
    initializeCarousel();
    initializeScrollAnimations();
    loadReadingHistory();
    
    // Event Listeners
    startReadingBtn.addEventListener('click', scrollToReading);
    singleCardBtn.addEventListener('click', () => performReading('single'));
    threeCardBtn.addEventListener('click', () => performReading('three'));
    newReadingBtn.addEventListener('click', resetReading);
    closeModal.addEventListener('click', () => modal.style.display = 'none');
    
    // Close modal on outside click
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.display = 'none';
        }
    });
});

// Initialize Particles Background
function initializeParticles() {
    new p5((p) => {
        let particles = [];
        
        p.setup = () => {
            let canvas = p.createCanvas(p.windowWidth, p.windowHeight);
            canvas.parent('particles-bg');
            
            // Create particles
            for (let i = 0; i < 50; i++) {
                particles.push({
                    x: p.random(p.width),
                    y: p.random(p.height),
                    vx: p.random(-0.5, 0.5),
                    vy: p.random(-0.5, 0.5),
                    size: p.random(2, 6),
                    opacity: p.random(0.1, 0.3)
                });
            }
        };
        
        p.draw = () => {
            p.clear();
            
            // Update and draw particles
            particles.forEach(particle => {
                particle.x += particle.vx;
                particle.y += particle.vy;
                
                // Wrap around edges
                if (particle.x < 0) particle.x = p.width;
                if (particle.x > p.width) particle.x = 0;
                if (particle.y < 0) particle.y = p.height;
                if (particle.y > p.height) particle.y = 0;
                
                // Draw particle
                p.fill(212, 175, 55, particle.opacity * 255);
                p.noStroke();
                p.ellipse(particle.x, particle.y, particle.size);
            });
        };
        
        p.windowResized = () => {
            p.resizeCanvas(p.windowWidth, p.windowHeight);
        };
    });
}

// Initialize Typewriter Effect
function initializeTypewriter() {
    const typed = new Typed('#typed-title', {
        strings: ['Art Nouveau Tarot', 'Mystical Insights', 'Ancient Wisdom'],
        typeSpeed: 80,
        backSpeed: 40,
        backDelay: 2000,
        loop: true,
        showCursor: true,
        cursorChar: '✦'
    });
}

// Initialize Featured Cards Carousel
function initializeCarousel() {
    const carousel = document.getElementById('featured-carousel');
    const featuredCards = tarotCards.major.slice(0, 6); // First 6 major arcana
    
    featuredCards.forEach(card => {
        const cardElement = createTarotCard(card, false);
        cardElement.addEventListener('click', () => showCardModal(card));
        carousel.appendChild(cardElement);
    });
}

// Initialize Scroll Animations
function initializeScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);
    
    document.querySelectorAll('.fade-in').forEach(el => {
        observer.observe(el);
    });
}

// Create Tarot Card Element
function createTarotCard(cardData, isReversed = false) {
    const cardContainer = document.createElement('div');
    cardContainer.className = 'card-container';
    
    const card = document.createElement('div');
    card.className = 'tarot-card';
    card.style.backgroundImage = `url('${cardData.image}')`;
    card.style.backgroundSize = 'cover';
    card.style.backgroundPosition = 'center';
    
    if (isReversed) {
        card.style.transform = 'rotate(180deg)';
    }
    
    cardContainer.appendChild(card);
    return cardContainer;
}

// Perform Reading
function performReading(type) {
    currentReading = [];
    cardDisplay.innerHTML = '';
    cardDisplay.style.display = 'flex';
    interpretation.style.display = 'none';
    
    let cards = [];
    let positions = [];
    
    if (type === 'single') {
        cards = [getRandomCard()];
        positions = ['Your Guidance'];
    } else if (type === 'three') {
        cards = [getRandomCard(), getRandomCard(), getRandomCard()];
        positions = ['Past', 'Present', 'Future'];
    }
    
    // Add reversed possibility
    cards = cards.map(card => ({
        ...card,
        reversed: Math.random() > 0.7 // 30% chance of reversed
    }));
    
    currentReading = { cards, positions, type, date: new Date() };
    
    // Animate card appearance
    cards.forEach((card, index) => {
        setTimeout(() => {
            const cardElement = createTarotCard(card, card.reversed);
            cardElement.addEventListener('click', () => showCardModal(card));
            
            // Add position label
            const label = document.createElement('div');
            label.className = 'text-center mt-4 text-antique-gold font-semibold';
            label.textContent = positions[index];
            cardElement.appendChild(label);
            
            cardDisplay.appendChild(cardElement);
            
            // Animate card
            anime({
                targets: cardElement,
                opacity: [0, 1],
                translateY: [50, 0],
                rotateY: [90, 0],
                duration: 800,
                delay: index * 200,
                easing: 'easeOutCubic'
            });
        }, index * 300);
    });
    
    // Show interpretation after cards are displayed
    setTimeout(() => {
        displayInterpretation();
    }, cards.length * 300 + 1000);
}

// Get Random Card
function getRandomCard() {
    const allCards = [...tarotCards.major, ...tarotCards.minor];
    return allCards[Math.floor(Math.random() * allCards.length)];
}

// Display Interpretation
function displayInterpretation() {
    const readingText = document.getElementById('reading-text');
    let interpretation = '';
    
    if (currentReading.type === 'single') {
        const card = currentReading.cards[0];
        const meaning = card.reversed ? card.reversed.meaning : card.upright.meaning;
        interpretation = `<p class="text-lg mb-4"><strong>${card.name}</strong> ${card.reversed ? '(Reversed)' : ''}</p><p>${meaning}</p>`;
    } else if (currentReading.type === 'three') {
        interpretation = '<div class="grid md:grid-cols-3 gap-6">';
        currentReading.cards.forEach((card, index) => {
            const meaning = card.reversed ? card.reversed.meaning : card.upright.meaning;
            interpretation += `
                <div class="text-center">
                    <h4 class="font-bold text-lg mb-2">${currentReading.positions[index]}</h4>
                    <p class="font-semibold mb-2">${card.name} ${card.reversed ? '(Reversed)' : ''}</p>
                    <p class="text-sm">${meaning}</p>
                </div>
            `;
        });
        interpretation += '</div>';
    }
    
    readingText.innerHTML = interpretation;
    interpretation.style.display = 'block';
    
    // Save to history
    saveReading();
    
    // Animate interpretation
    anime({
        targets: interpretation,
        opacity: [0, 1],
        translateY: [30, 0],
        duration: 800,
        easing: 'easeOutCubic'
    });
}

// Show Card Modal
function showCardModal(card) {
    const modalCardImage = document.getElementById('modal-card-image');
    const modalCardName = document.getElementById('modal-card-name');
    const modalInterpretation = document.getElementById('modal-interpretation');
    
    modalCardImage.innerHTML = `<img src="${card.image}" alt="${card.name}" class="w-48 h-auto rounded-lg mx-auto">`;
    modalCardName.textContent = card.name;
    
    const meaning = card.reversed ? card.reversed : card.upright;
    modalInterpretation.innerHTML = `
        <div class="grid md:grid-cols-2 gap-6">
            <div>
                <h4 class="font-bold mb-2">Keywords</h4>
                <p class="text-sm mb-4">${card.keywords.join(', ')}</p>
                <h4 class="font-bold mb-2">General Meaning</h4>
                <p class="text-sm mb-4">${meaning.meaning}</p>
            </div>
            <div>
                <h4 class="font-bold mb-2">Love</h4>
                <p class="text-sm mb-4">${meaning.love}</p>
                <h4 class="font-bold mb-2">Career</h4>
                <p class="text-sm mb-4">${meaning.career}</p>
            </div>
        </div>
        <div class="mt-6">
            <h4 class="font-bold mb-2">Advice</h4>
            <p class="text-sm">${meaning.advice}</p>
        </div>
    `;
    
    modal.style.display = 'flex';
    
    // Animate modal
    anime({
        targets: '.modal-content',
        scale: [0.8, 1],
        opacity: [0, 1],
        duration: 400,
        easing: 'easeOutCubic'
    });
}

// Reset Reading
function resetReading() {
    cardDisplay.style.display = 'none';
    interpretation.style.display = 'none';
    currentReading = [];
}

// Save Reading to History
function saveReading() {
    readingHistory.unshift(currentReading);
    if (readingHistory.length > 10) {
        readingHistory = readingHistory.slice(0, 10);
    }
    localStorage.setItem('tarotHistory', JSON.stringify(readingHistory));
    updateReadingHistory();
}

// Load Reading History
function loadReadingHistory() {
    updateReadingHistory();
}

// Update Reading History Display
function updateReadingHistory() {
    const historyContainer = document.getElementById('reading-history');
    
    if (readingHistory.length === 0) {
        historyContainer.innerHTML = '<p class="text-center text-charcoal">Your reading history will appear here. Start by drawing some cards!</p>';
        return;
    }
    
    let historyHTML = '<div class="space-y-4">';
    readingHistory.forEach((reading, index) => {
        const date = new Date(reading.date).toLocaleDateString();
        const cardNames = reading.cards.map(card => card.name).join(', ');
        
        historyHTML += `
            <div class="border-l-4 border-antique-gold pl-4 py-2">
                <div class="flex justify-between items-start">
                    <div>
                        <h4 class="font-semibold text-deep-emerald">${reading.type === 'single' ? 'Single Card' : 'Three Card'} Reading</h4>
                        <p class="text-sm text-charcoal mt-1">${cardNames}</p>
                    </div>
                    <span class="text-sm text-gray-500">${date}</span>
                </div>
            </div>
        `;
    });
    historyHTML += '</div>';
    
    historyContainer.innerHTML = historyHTML;
}

// Scroll to Reading Section
function scrollToReading() {
    document.getElementById('reading-section').scrollIntoView({
        behavior: 'smooth'
    });
}

// Utility Functions
function showNotification(message) {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = 'fixed top-20 right-6 bg-antique-gold text-deep-emerald px-6 py-3 rounded-lg shadow-lg z-50';
    notification.textContent = message;
    document.body.appendChild(notification);
    
    // Animate in
    anime({
        targets: notification,
        translateX: [300, 0],
        opacity: [0, 1],
        duration: 400,
        easing: 'easeOutCubic'
    });
    
    // Remove after 3 seconds
    setTimeout(() => {
        anime({
            targets: notification,
            translateX: [0, 300],
            opacity: [1, 0],
            duration: 400,
            easing: 'easeInCubic',
            complete: () => {
                document.body.removeChild(notification);
            }
        });
    }, 3000);
}