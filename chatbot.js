/* ===================================
   FAVORITE DESIGN — Chatbot FR
   Lead capture → favoritedesign.ca@gmail.com
   =================================== */

const FORMSPREE_ENDPOINT = 'https://formspree.io/f/xpwzwqzy';

let chatOpen = false;
let chatState = 'greeting';
let leadData = {};

const msgs = document.getElementById('chatMessages');
const opts = document.getElementById('chatOptions');
const inp = document.getElementById('chatInput');

function toggleChat() {
  chatOpen = !chatOpen;
  const win = document.getElementById('chatbot-window');
  const badge = document.querySelector('.chatbot-badge');
  if (chatOpen) {
    win.classList.add('open');
    if (badge) badge.style.display = 'none';
    if (msgs && msgs.children.length === 0) initChat();
    if (inp) inp.focus();
  } else {
    win.classList.remove('open');
  }
}

function initChat() {
  setTimeout(() => {
    addBotMsg('Bonjour! 👋 Bienvenue chez **Favorite Design**.');
    setTimeout(() => {
      addBotMsg('Je suis là pour vous aider. Que souhaitez-vous faire?');
      showOptions([
        { label: '📋 Demander un devis', value: 'devis' },
        { label: '❓ Poser une question', value: 'faq' },
        { label: '🖼️ Voir la galerie', value: 'galerie' },
      ]);
    }, 800);
  }, 300);
}

// Auto-open after 5 seconds (first visit only)
if (!sessionStorage.getItem('chatOpened')) {
  setTimeout(() => {
    if (!chatOpen) {
      toggleChat();
      sessionStorage.setItem('chatOpened', '1');
    }
  }, 5000);
}

function addBotMsg(text) {
  const div = document.createElement('div');
  div.className = 'chat-msg bot';
  // Bold markdown support
  const formatted = text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
  div.innerHTML = `<div class="bubble">${formatted}</div>`;
  msgs.appendChild(div);
  msgs.scrollTop = msgs.scrollHeight;
}

function addUserMsg(text) {
  const div = document.createElement('div');
  div.className = 'chat-msg user';
  div.innerHTML = `<div class="bubble">${text}</div>`;
  msgs.appendChild(div);
  msgs.scrollTop = msgs.scrollHeight;
}

function showOptions(options) {
  opts.innerHTML = '';
  options.forEach(opt => {
    const btn = document.createElement('button');
    btn.className = 'chat-option';
    btn.textContent = opt.label;
    btn.onclick = () => handleOption(opt.value, opt.label);
    opts.appendChild(btn);
  });
}

function clearOptions() {
  opts.innerHTML = '';
}

function handleOption(value, label) {
  addUserMsg(label);
  clearOptions();

  switch (value) {
    // MAIN MENU
    case 'devis':
      chatState = 'devis_name';
      setTimeout(() => {
        addBotMsg('Parfait! Je vais prendre note de vos informations pour vous préparer une soumission.');
        setTimeout(() => addBotMsg('Quel est votre **prénom et nom**?'), 600);
      }, 300);
      break;

    case 'faq':
      chatState = 'faq';
      setTimeout(() => {
        addBotMsg('Bien sûr! Sur quel sujet avez-vous une question?');
        showOptions([
          { label: '💡 C\'est quoi un plafond tendu?', value: 'faq_quoi' },
          { label: '💰 Quel est le prix?', value: 'faq_prix' },
          { label: '⏱️ Délai d\'installation?', value: 'faq_delai' },
          { label: '🔒 Quelle garantie?', value: 'faq_garantie' },
          { label: '← Retour', value: 'menu' },
        ]);
      }, 400);
      break;

    case 'galerie':
      chatState = 'idle';
      setTimeout(() => {
        addBotMsg('Vous pouvez voir toutes nos réalisations dans notre galerie — résidentiel, commercial et éclairage LED. 🖼️');
        setTimeout(() => {
          addBotMsg('👉 <a href="galerie.html" style="color:var(--gold);font-weight:600;">Voir la galerie →</a>');
          setTimeout(() => {
            addBotMsg('Autre chose que je peux faire pour vous?');
            showOptions([
              { label: '📋 Demander un devis', value: 'devis' },
              { label: '❓ Questions sur nos services', value: 'faq' },
            ]);
          }, 600);
        }, 600);
      }, 400);
      break;

    case 'menu':
      chatState = 'greeting';
      setTimeout(() => {
        addBotMsg('Bien sûr! Comment puis-je vous aider?');
        showOptions([
          { label: '📋 Demander un devis', value: 'devis' },
          { label: '❓ Poser une question', value: 'faq' },
          { label: '🖼️ Voir la galerie', value: 'galerie' },
        ]);
      }, 400);
      break;

    // FAQ
    case 'faq_quoi':
      setTimeout(() => {
        addBotMsg('Un **plafond tendu** est une membrane souple (PVC ou polyester) tendue sur un cadre fixé au mur. Résultat : un fini parfaitement lisse, sans joints ni plâtrage.');
        setTimeout(() => {
          addBotMsg('On peut y intégrer des spots LED, de l\'éclairage rétroéclairé, ou même imprimer une photo dessus. Résistant à l\'humidité et garanti 10 ans.');
          setTimeout(() => {
            addBotMsg('D\'autres questions?');
            showOptions([
              { label: '💰 Quel est le prix?', value: 'faq_prix' },
              { label: '⏱️ Délai d\'installation?', value: 'faq_delai' },
              { label: '📋 Demander un devis', value: 'devis' },
              { label: '← Menu principal', value: 'menu' },
            ]);
          }, 600);
        }, 800);
      }, 400);
      break;

    case 'faq_prix':
      setTimeout(() => {
        addBotMsg('Le prix dépend de la **superficie**, de la finition choisie et de la complexité du projet.');
        setTimeout(() => {
          addBotMsg('En général, les projets résidentiels se situent entre **8 $ et 20 $ par pi²**. Un devis précis est toujours gratuit et sans engagement.');
          setTimeout(() => {
            addBotMsg('Voulez-vous recevoir une soumission personnalisée?');
            showOptions([
              { label: '📋 Oui, demander un devis', value: 'devis' },
              { label: '⏱️ Délai d\'installation?', value: 'faq_delai' },
              { label: '← Menu principal', value: 'menu' },
            ]);
          }, 600);
        }, 700);
      }, 400);
      break;

    case 'faq_delai':
      setTimeout(() => {
        addBotMsg('L\'installation est **très rapide** : une pièce standard se fait en 2 à 4 heures. Un appartement complet peut prendre 1 à 2 jours.');
        setTimeout(() => {
          addBotMsg('**Aucun délai de séchage** — vous pouvez utiliser la pièce immédiatement après l\'installation. Et pas de poussière excessive!');
          setTimeout(() => {
            showOptions([
              { label: '📋 Demander un devis gratuit', value: 'devis' },
              { label: '🔒 Quelle garantie?', value: 'faq_garantie' },
              { label: '← Menu principal', value: 'menu' },
            ]);
          }, 500);
        }, 700);
      }, 400);
      break;

    case 'faq_garantie':
      setTimeout(() => {
        addBotMsg('Nos plafonds tendus sont garantis **10 ans** contre les déformations, décolorations et défauts de fabrication.');
        setTimeout(() => {
          addBotMsg('Nos matériaux sont certifiés M1 (résistance au feu) et conformes aux normes canadiennes. Notre main-d\'œuvre est également garantie.');
          setTimeout(() => {
            showOptions([
              { label: '📋 Demander un devis gratuit', value: 'devis' },
              { label: '← Menu principal', value: 'menu' },
            ]);
          }, 500);
        }, 700);
      }, 400);
      break;

    // DEVIS TYPE
    case 'devis_type_residential':
    case 'devis_type_commercial':
    case 'devis_type_combined':
      leadData.type = label;
      chatState = 'devis_phone';
      setTimeout(() => {
        addBotMsg('Très bien! Et votre **numéro de téléphone**?');
      }, 400);
      break;

    // SEND CONFIRMATION
    case 'send_yes':
      clearOptions();
      setTimeout(async () => {
        addBotMsg('Envoi en cours...');
        const sent = await submitLead();
        if (sent) {
          addBotMsg('✅ **Parfait! Votre demande a été reçue.**');
          setTimeout(() => {
            addBotMsg(`Notre équipe vous contactera dans les prochaines 24 heures au ${leadData.phone}. Merci de votre confiance!`);
            setTimeout(() => {
              addBotMsg('Y a-t-il autre chose que je peux faire pour vous?');
              showOptions([
                { label: '🖼️ Voir la galerie', value: 'galerie' },
                { label: '← Menu principal', value: 'menu' },
              ]);
            }, 600);
          }, 600);
        } else {
          addBotMsg('❌ Un problème est survenu lors de l\'envoi. Veuillez nous appeler directement au **514-665-4452**.');
        }
      }, 400);
      break;

    case 'send_no':
      chatState = 'devis_name';
      setTimeout(() => {
        addBotMsg('Pas de souci! Recommençons. Quel est votre **prénom et nom**?');
        leadData = {};
      }, 400);
      break;
  }
}

function sendMsg() {
  if (!inp) return;
  const text = inp.value.trim();
  if (!text) return;
  addUserMsg(text);
  inp.value = '';
  clearOptions();

  setTimeout(() => {
    handleTextInput(text);
  }, 300);
}

function handleTextInput(text) {
  switch (chatState) {
    case 'devis_name':
      leadData.name = text;
      chatState = 'devis_type';
      addBotMsg(`Enchanté, **${text}**! Quel type de projet souhaitez-vous réaliser?`);
      showOptions([
        { label: '🏠 Résidentiel', value: 'devis_type_residential' },
        { label: '🏢 Commercial', value: 'devis_type_commercial' },
        { label: '🔀 Combiné (plusieurs services)', value: 'devis_type_combined' },
      ]);
      break;

    case 'devis_phone':
      leadData.phone = text;
      chatState = 'devis_email';
      addBotMsg('Merci! Et votre **adresse courriel**?');
      break;

    case 'devis_email':
      leadData.email = text;
      chatState = 'devis_details';
      addBotMsg('Excellent! Décrivez brièvement votre projet — superficie approximative, finition souhaitée, ou toute autre information utile.');
      break;

    case 'devis_details':
      leadData.details = text;
      chatState = 'devis_confirm';
      addBotMsg('Voici un résumé de votre demande :');
      setTimeout(() => {
        addBotMsg(
          `📋 **Nom :** ${leadData.name}\n` +
          `📞 **Téléphone :** ${leadData.phone}\n` +
          `📧 **Courriel :** ${leadData.email}\n` +
          `🏠 **Type :** ${leadData.type}\n` +
          `📝 **Détails :** ${leadData.details}`
        );
        setTimeout(() => {
          addBotMsg('Voulez-vous envoyer cette demande?');
          showOptions([
            { label: '✅ Oui, envoyer', value: 'send_yes' },
            { label: '✏️ Non, recommencer', value: 'send_no' },
          ]);
        }, 400);
      }, 400);
      break;

    default:
      // Free-text fallback
      const lower = text.toLowerCase();
      if (lower.includes('prix') || lower.includes('coût') || lower.includes('tarif')) {
        handleOption('faq_prix', 'Prix');
      } else if (lower.includes('délai') || lower.includes('temps') || lower.includes('rapide')) {
        handleOption('faq_delai', 'Délai');
      } else if (lower.includes('garantie')) {
        handleOption('faq_garantie', 'Garantie');
      } else if (lower.includes('devis') || lower.includes('soumission') || lower.includes('demande')) {
        handleOption('devis', 'Demande de devis');
      } else if (lower.includes('galerie') || lower.includes('photo') || lower.includes('réalisation')) {
        handleOption('galerie', 'Galerie');
      } else {
        addBotMsg('Je ne suis pas sûr de comprendre votre demande. Voici ce que je peux faire pour vous :');
        showOptions([
          { label: '📋 Demander un devis', value: 'devis' },
          { label: '❓ Poser une question', value: 'faq' },
          { label: '🖼️ Voir la galerie', value: 'galerie' },
          { label: '📞 Nous appeler', value: 'call' },
        ]);
      }
  }
}

async function submitLead() {
  try {
    const body = new FormData();
    body.append('_subject', `Nouveau devis chatbot — ${leadData.name}`);
    body.append('Nom', leadData.name || '');
    body.append('Téléphone', leadData.phone || '');
    body.append('Courriel', leadData.email || '');
    body.append('Type de projet', leadData.type || '');
    body.append('Détails', leadData.details || '');
    body.append('Source', 'Chatbot Favorite Design');

    const res = await fetch(FORMSPREE_ENDPOINT, {
      method: 'POST',
      body,
      headers: { 'Accept': 'application/json' }
    });
    return res.ok;
  } catch {
    return false;
  }
}
