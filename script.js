// script.js – Gestion du menu hamburger

const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
});

// Optionnel : fermer le menu quand on clique sur un lien (mobile)
const navLinks = document.querySelectorAll('.nav-link');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
    });
});





// script.js – Interactions pour la section navette (exemple)
document.addEventListener('DOMContentLoaded', () => {
    const airportBtn = document.querySelector('.btn-airport');
    const rentalBtn = document.querySelector('.btn-rental');

    if (airportBtn) {
        airportBtn.addEventListener('click', (e) => {
            e.preventDefault();
            // Remplacez par votre lien réel
            alert('Redirection vers la réservation de navette aéroport (lien à configurer)');
            // window.location.href = '/navette-aeroport';
        });
    }

    if (rentalBtn) {
        rentalBtn.addEventListener('click', (e) => {
            e.preventDefault();
            alert('Redirection vers la location de véhicules (lien à configurer)');
            // window.location.href = '/location-vehicules';
        });
    }
});





// script.js – Gestion du formulaire de réservation navette aéroport

document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('airport-shuttle-form');
    if (!form) return; // Sortir si le formulaire n'est pas présent

    const submitBtn = document.getElementById('submit-btn');
    const formMessage = document.getElementById('form-message');

    form.addEventListener('submit', async function(e) {
        e.preventDefault();

        // Désactiver le bouton
        submitBtn.disabled = true;
        submitBtn.textContent = 'Envoi en cours...';

        const formData = new FormData(form);

        try {
            const response = await fetch(form.action, {
                method: 'POST',
                body: formData,
                headers: {
                    'Accept': 'application/json'
                }
            });

            if (response.ok) {
                formMessage.textContent = '✅ Réservation envoyée avec succès !';
                formMessage.style.color = '#0F9D58';
                form.reset(); // Réinitialiser tous les champs

                // Effet visuel sur le bouton
                submitBtn.classList.add('success');
                submitBtn.textContent = 'Envoyé !';
                setTimeout(() => {
                    submitBtn.classList.remove('success');
                    submitBtn.textContent = 'Envoyer';
                }, 3000);
            } else {
                const data = await response.json();
                throw new Error(data.error || 'Erreur lors de l\'envoi');
            }
        } catch (error) {
            formMessage.textContent = '❌ ' + error.message;
            formMessage.style.color = '#dc2626';
            submitBtn.disabled = false;
            submitBtn.textContent = 'Envoyer';
        } finally {
            // Réactiver le bouton après 3 secondes (sauf si erreur)
            setTimeout(() => {
                submitBtn.disabled = false;
            }, 3000);
        }
    });
});






// script.js – animations supplémentaires pour la section partenaires (facultatif)
document.addEventListener('DOMContentLoaded', () => {
    // Exemple : ajout d'un effet de clic sur le bouton
    const btn = document.querySelector('.btn-outline');
    if (btn) {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            alert('Redirection vers la liste complète des partenaires (fonctionnalité à venir)');
            // Ici vous pouvez rediriger vers une page dédiée
            // window.location.href = '/partenaires';
        });
    }

    // Optionnel : animation d'apparition des logos au scroll
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = 1;
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.2 });

    document.querySelectorAll('.partner-card').forEach(card => {
        card.style.opacity = 0;
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });
});





// script.js – Gestion du formulaire de réservation

document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('reservation-form');
    const submitBtn = document.getElementById('submit-btn');
    const formMessage = document.getElementById('form-message');

    // Intercepter la soumission pour un envoi AJAX
    form.addEventListener('submit', async function(e) {
        e.preventDefault(); // Empêche le rechargement

        // Désactiver le bouton pour éviter les doubles envois
        submitBtn.disabled = true;
        submitBtn.textContent = 'Envoi en cours...';

        // Collecter les données
        const formData = new FormData(form);

        try {
            const response = await fetch(form.action, {
                method: 'POST',
                body: formData,
                headers: {
                    'Accept': 'application/json'
                }
            });

            if (response.ok) {
                // Succès
                formMessage.textContent = '✅ Réservation envoyée avec succès !';
                formMessage.style.color = '#0F9D58';
                // Réinitialiser le formulaire
                form.reset();
                // Bouton devient vert
                submitBtn.classList.add('success');
                submitBtn.textContent = 'Envoyé !';
                // Après 2 secondes, retour à l'état normal
                setTimeout(() => {
                    submitBtn.classList.remove('success');
                    submitBtn.textContent = 'Envoyer';
                }, 2000);
            } else {
                // Erreur
                const data = await response.json();
                throw new Error(data.error || 'Erreur lors de l\'envoi');
            }
        } catch (error) {
            formMessage.textContent = '❌ ' + error.message;
            formMessage.style.color = '#dc2626';
            submitBtn.disabled = false;
            submitBtn.textContent = 'Envoyer';
        } finally {
            // Réactiver le bouton après 2 secondes (sauf si erreur)
            if (!submitBtn.disabled) {
                // déjà géré dans catch
            } else {
                // Pour le cas succès, on réactive après le timeout
                setTimeout(() => {
                    submitBtn.disabled = false;
                }, 2000);
            }
        }
    });
});



// Gestion du formulaire de location de voiture
document.addEventListener('DOMContentLoaded', function() {
    const rentalForm = document.getElementById('car-rental-form');
    if (!rentalForm) return;

    const submitBtn = document.getElementById('rental-submit-btn');
    const formMessage = document.getElementById('rental-form-message');

    rentalForm.addEventListener('submit', async function(e) {
        e.preventDefault();

        // Désactiver le bouton pendant l'envoi
        submitBtn.disabled = true;
        submitBtn.textContent = 'Envoi en cours...';

        const formData = new FormData(rentalForm);

        try {
            const response = await fetch(rentalForm.action, {
                method: 'POST',
                body: formData,
                headers: {
                    'Accept': 'application/json'
                }
            });

            if (response.ok) {
                formMessage.textContent = '✅ Demande de location envoyée avec succès !';
                formMessage.style.color = '#0F9D58';
                rentalForm.reset(); // Réinitialiser tous les champs

                // Effet visuel sur le bouton
                submitBtn.classList.add('success');
                submitBtn.textContent = 'Envoyé !';
                setTimeout(() => {
                    submitBtn.classList.remove('success');
                    submitBtn.textContent = 'Envoyer';
                }, 3000);
            } else {
                const data = await response.json();
                throw new Error(data.error || 'Erreur lors de l\'envoi');
            }
        } catch (error) {
            formMessage.textContent = '❌ ' + error.message;
            formMessage.style.color = '#dc2626';
            submitBtn.disabled = false;
            submitBtn.textContent = 'Envoyer';
        } finally {
            // Réactiver le bouton après 3 secondes (sauf erreur)
            setTimeout(() => {
                submitBtn.disabled = false;
            }, 3000);
        }
    });
});








// script.js – Gestion du formulaire de contact

document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('contact-form');
    const submitBtn = document.getElementById('submit-btn');
    const formMessage = document.getElementById('form-message');

    if (!form) return; // Sécurité si la section n'est pas présente

    form.addEventListener('submit', async function(e) {
        e.preventDefault();

        // Désactiver le bouton pour éviter les doubles envois
        submitBtn.disabled = true;
        submitBtn.textContent = 'Envoi en cours...';

        const formData = new FormData(form);

        try {
            const response = await fetch(form.action, {
                method: 'POST',
                body: formData,
                headers: {
                    'Accept': 'application/json'
                }
            });

            if (response.ok) {
                // Succès
                formMessage.textContent = '✅ Message envoyé avec succès !';
                formMessage.style.color = '#0F9D58';
                form.reset(); // Réinitialiser tous les champs

                // Changer temporairement le bouton (optionnel)
                submitBtn.classList.add('success');
                submitBtn.textContent = 'Envoyé !';
                setTimeout(() => {
                    submitBtn.classList.remove('success');
                    submitBtn.textContent = 'Envoyer';
                }, 3000);
            } else {
                const data = await response.json();
                throw new Error(data.error || 'Erreur lors de l\'envoi');
            }
        } catch (error) {
            formMessage.textContent = '❌ ' + error.message;
            formMessage.style.color = '#dc2626'; // rouge
            submitBtn.disabled = false;
            submitBtn.textContent = 'Envoyer';
        } finally {
            // Réactiver le bouton après 3 secondes (sauf si erreur)
            setTimeout(() => {
                submitBtn.disabled = false;
            }, 3000);
        }
    });
});






// script.js – Ajout de l'année en cours dans le footer
document.addEventListener('DOMContentLoaded', function() {
    const yearSpan = document.getElementById('current-year');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }
});