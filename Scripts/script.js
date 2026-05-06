// ==================== PROGRAMACIÓN ORIENTADA A OBJETOS ====================

class CardItem {
    constructor(id, nombre, descripcion, precio, imagen) {
        this.id = id;
        this.nombre = nombre;
        this.descripcion = descripcion;
        this.precio = precio;
        this.imagen = imagen;
    }
    
    generateCard() {
        throw new Error('Debe implementar generateCard()');
    }
}


// Clase para manejar restaurantes
class Restaurant extends CardItem {
    constructor(id, nombre, categoria, descripcion, precio, rating, imagen) {
        super(id, nombre, descripcion, precio, imagen);
        this.categoria = categoria;
        this.rating = rating;
    }
    
    generateCard() {
        return `
            <div class="swiper-slide">
                <div class="bg-white rounded-2xl shadow-lg overflow-hidden card-hover relative max-w-sm mx-auto">
                    <div class="img-placeholder h-64">
                        <img src="${this.imagen}" alt="${this.nombre}" class="w-full h-full object-cover">
                    </div>
                    <div class="p-6 relative z-10">
                        <div class="flex items-center justify-between mb-2">
                            <span class="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm font-medium">
                                ${this.categoria}
                            </span>
                            <div class="flex items-center">
                                <i class="fas fa-star text-yellow-500 mr-1"></i>
                                <span class="font-semibold">${this.rating}</span>
                            </div>
                        </div>
                        <h3 class="text-xl font-bold text-gray-800 mb-2">${this.nombre}</h3>
                        <p class="text-gray-600 mb-4">${this.descripcion}</p>
                        <div class="flex items-center justify-between">
                            <span class="text-2xl font-bold text-gray-800">${this.precio}</span>
                            <button class="bg-gray-800 text-white px-6 py-2 rounded-lg hover:bg-gray-700 transition-all">
                                Ver Más
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }
}

// Clase para manejar productos
class Product extends CardItem {
    constructor(id, nombre, descripcion, precio, imagen, categoria = 'General') {
        super(id, nombre, descripcion, precio, imagen);
        this.categoria = categoria;
    }
    
    generateCard() {
        return `
            <div class="bg-white rounded-xl shadow-lg overflow-hidden card-hover relative">
                <div class="img-placeholder h-48">
                    <img src="${this.imagen}" alt="${this.nombre}" class="w-full h-full object-cover">
                </div>
                <div class="p-5 relative z-10">
                    <h4 class="text-lg font-bold text-gray-800 mb-2">${this.nombre}</h4>
                    <p class="text-gray-600 text-sm mb-3">${this.descripcion}</p>
                    <div class="flex items-center justify-between">
                        <span class="text-xl font-bold text-gray-800">${this.precio}</span>
                        <button class="bg-gray-700 text-white px-4 py-2 rounded-lg text-sm hover:bg-gray-600 transition-all">
                            <i class="fas fa-shopping-cart mr-1"></i>Agregar
                        </button>
                    </div>
                </div>
            </div>
        `;
    }
}

// Clase para manejar imágenes de galería
class GalleryImage {
    constructor(src, alt, title = '') {
        this.src = src;
        this.alt = alt;
        this.title = title;
    }
    
    generateThumbnail() {
        return `
            <div class="gallery-item img-placeholder h-64 cursor-pointer overflow-hidden rounded-lg hover:opacity-90 transition-opacity" 
                 data-image-src="${this.src}" 
                 data-image-alt="${this.alt}">
                <img src="${this.src}" alt="${this.alt}" class="w-full h-full object-cover">
            </div>
        `;
    }
}

// Clase para manejar el modal de galería
class GalleryModal {
    constructor() {
        this.modal = null;
        this.currentIndex = 0;
        this.images = [];
        this.init();
    }
    
    init() {
        this.createModal();
        this.setupEventListeners();
    }
    
    createModal() {
        const modalHTML = `
            <div id="galleryModal" class="fixed inset-0 bg-black bg-opacity-90 z-50 hidden items-center justify-center p-4">
                <button id="closeModal" class="absolute top-4 right-4 text-white text-4xl hover:text-gray-300 transition-colors z-10">
                    <i class="fas fa-times"></i>
                </button>
                
                <button id="prevImage" class="absolute left-4 text-white text-4xl hover:text-gray-300 transition-colors z-10 hidden md:block">
                    <i class="fas fa-chevron-left"></i>
                </button>
                
                <button id="nextImage" class="absolute right-4 text-white text-4xl hover:text-gray-300 transition-colors z-10 hidden md:block">
                    <i class="fas fa-chevron-right"></i>
                </button>
                
                <div class="max-w-5xl max-h-[90vh] w-full relative">
                    <img id="modalImage" src="" alt="" class="w-full h-auto max-h-[90vh] object-contain rounded-lg">
                    <div id="imageCaption" class="text-white text-center mt-4 text-lg"></div>
                    <div id="imageCounter" class="text-white text-center mt-2 text-sm"></div>
                </div>
            </div>
        `;
        
        $('body').append(modalHTML);
        this.modal = $('#galleryModal');
    }
    
    setupEventListeners() {
        const self = this;
        
        // Cerrar modal
        $('#closeModal').click(() => this.close());
        
        // Cerrar al hacer click fuera de la imagen
        this.modal.click(function(e) {
            if (e.target.id === 'galleryModal') {
                self.close();
            }
        });
        
        // Navegación con flechas
        $('#prevImage').click(() => this.prev());
        $('#nextImage').click(() => this.next());
        
        // Navegación con teclado
        $(document).keydown(function(e) {
            if (!self.modal.hasClass('hidden')) {
                if (e.key === 'Escape') self.close();
                if (e.key === 'ArrowLeft') self.prev();
                if (e.key === 'ArrowRight') self.next();
            }
        });
    }
    
    open(imageSrc, imageAlt, index = 0) {
        this.currentIndex = index;
        this.updateImage(imageSrc, imageAlt);
        this.modal.removeClass('hidden').addClass('flex');
        $('body').css('overflow', 'hidden');
    }
    
    close() {
        this.modal.removeClass('flex').addClass('hidden');
        $('body').css('overflow', 'auto');
    }
    
    updateImage(src, alt) {
        $('#modalImage').attr('src', src).attr('alt', alt);
        $('#imageCaption').text(alt);
        
        if (this.images.length > 0) {
            $('#imageCounter').text(`${this.currentIndex + 1} / ${this.images.length}`);
        }
    }
    
    setImages(images) {
        this.images = images;
    }
    
    prev() {
        if (this.images.length === 0) return;
        
        this.currentIndex = (this.currentIndex - 1 + this.images.length) % this.images.length;
        const img = this.images[this.currentIndex];
        this.updateImage(img.src, img.alt);
    }
    
    next() {
        if (this.images.length === 0) return;
        
        this.currentIndex = (this.currentIndex + 1) % this.images.length;
        const img = this.images[this.currentIndex];
        this.updateImage(img.src, img.alt);
    }
}

// Clase para manejar la galería
class GalleryManager {
    constructor(containerId) {
        this.container = $(`#${containerId}`);
        this.modal = new GalleryModal();
        this.images = [];
    }
    
    addImage(image) {
        this.images.push(image);
    }
    
    render() {
        this.container.empty();
        
        this.images.forEach((image, index) => {
            const thumbnail = $(image.generateThumbnail());
            
            // Agregar evento click a cada imagen
            thumbnail.click(() => {
                this.modal.setImages(this.images);
                this.modal.open(image.src, image.alt, index);
            });
            
            this.container.append(thumbnail);
        });
    }
    
    loadFromData(imagesData) {
        imagesData.forEach(data => {
            const image = new GalleryImage(data.src, data.alt, data.title || '');
            this.addImage(image);
        });
        this.render();
    }
}

// Clase para validación de formularios
class FormValidator {
    constructor(formId) {
        this.form = document.getElementById(formId);
        this.errors = {};
    }
    
    validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }
    
    validatePhone(phone) {
        const re = /^[0-9]{10}$/;
        return re.test(phone.replace(/\s/g, ''));
    }
    
    validateField(field) {
        const value = field.value.trim();
        const fieldName = field.name;
        let isValid = true;
        
        if (field.required && !value) {
            isValid = false;
            this.errors[fieldName] = 'Este campo es requerido';
        } else if (field.type === 'email' && !this.validateEmail(value)) {
            isValid = false;
            this.errors[fieldName] = 'Email inválido';
        } else if (field.type === 'tel' && !this.validatePhone(value)) {
            isValid = false;
            this.errors[fieldName] = 'Teléfono inválido (10 dígitos)';
        } else if (field.type === 'checkbox' && field.required && !field.checked) {
            isValid = false;
            this.errors[fieldName] = 'Debes aceptar este campo';
        } else {
            delete this.errors[fieldName];
        }
        
        return isValid;
    }
    
    showError(field) {
        field.classList.add('error');
        const errorMsg = field.parentElement.querySelector('.error-message');
        if (errorMsg) {
            errorMsg.style.display = 'block';
            errorMsg.textContent = this.errors[field.name] || 'Campo inválido';
        }
    }
    
    hideError(field) {
        field.classList.remove('error');
        const errorMsg = field.parentElement.querySelector('.error-message');
        if (errorMsg) {
            errorMsg.style.display = 'none';
        }
    }
    
    validate() {
        this.errors = {};
        const fields = this.form.querySelectorAll('input, select, textarea');
        let isValid = true;
        
        fields.forEach(field => {
            if (!this.validateField(field)) {
                this.showError(field);
                isValid = false;
            } else {
                this.hideError(field);
            }
        });
        
        return isValid;
    }
}

// Clase para manejar el formulario de contacto
class FormManager {
    constructor(formId, successMessageId) {
        this.form = $(`#${formId}`);
        this.successMessage = $(`#${successMessageId}`);
        this.validator = new FormValidator(formId);
        this.init();
    }
    
    init() {
        this.setupRealTimeValidation();
        this.setupSubmit();
    }
    
    setupRealTimeValidation() {
        const self = this;
        this.form.find('input, select, textarea').on('blur', function() {
            self.validator.validateField(this);
            if (self.validator.errors[this.name]) {
                self.validator.showError(this);
            } else {
                self.validator.hideError(this);
            }
        });
    }
    
    setupSubmit() {
        const self = this;
        this.form.submit(function(e) {
            e.preventDefault();
            self.handleSubmit();
        });
    }
    
    collectFormData() {
        return {
            nombre: this.form.find('input[name="nombre"]').val(),
            email: this.form.find('input[name="email"]').val(),
            telefono: this.form.find('input[name="telefono"]').val(),
            tipo: this.form.find('select[name="tipo"]').val(),
            mensaje: this.form.find('textarea[name="mensaje"]').val(),
            newsletter: this.form.find('input[name="newsletter"]').is(':checked'),
            fecha: new Date().toISOString()
        };
    }
    
    handleSubmit() {
        if (this.validator.validate()) {
            const formData = this.collectFormData();
            
            console.log('Datos del formulario:', JSON.stringify(formData, null, 2));
            
            this.saveToStorage(formData);
            this.showSuccessMessage();
            this.resetForm();
        } else {
            console.log('Formulario con errores:', this.validator.errors);
        }
    }
    
    saveToStorage(data) {
        const submissions = JSON.parse(localStorage.getItem('formSubmissions') || '[]');
        submissions.push(data);
        localStorage.setItem('formSubmissions', JSON.stringify(submissions));
    }
    
    showSuccessMessage() {
        const self = this;
        this.successMessage.slideDown(400);
        setTimeout(function() {
            self.successMessage.slideUp(400);
        }, 5000);
    }
    
    resetForm() {
        this.form[0].reset();
    }
}

// Clase para manejar la API del clima
class WeatherAPI {
    constructor() {
        this.city = 'Bucaramanga';
        this.apiKey = 'demo';
    }
    
    async fetchWeather() {
        try {
            const weatherData = {
                temp: 24,
                description: 'Parcialmente nublado',
                icon: 'cloud-sun'
            };
            
            this.displayWeather(weatherData);
        } catch (error) {
            console.error('Error fetching weather:', error);
            this.displayWeather({
                temp: 24,
                description: 'Ciudad de la eterna primavera',
                icon: 'sun'
            });
        }
    }
    
    displayWeather(data) {
        const tempElement = document.getElementById('weatherTemp');
        const iconElement = document.getElementById('weatherIcon');
        
        if (tempElement && iconElement) {
            tempElement.innerHTML = `${data.temp}°C <span class="text-sm font-normal text-gray-600">${data.description}</span>`;
            iconElement.innerHTML = `<i class="fas fa-${data.icon} text-gray-600"></i>`;
        }
    }
}

// Clase para gestionar datos
class DataManager {
    constructor() {
        this.restaurants = [];
        this.products = [];
    }
    
    loadRestaurants(data) {
        this.restaurants = data.restaurantes.map(r => 
            new Restaurant(r.id, r.nombre, r.categoria, r.descripcion, r.precio, r.rating, r.imagen)
        );
    }
    
    loadProducts(data) {
        this.products = data.productos.map(p => 
            new Product(p.id, p.nombre, p.descripcion, p.precio, p.imagen)
        );
    }
    
    getRestaurants() {
        return this.restaurants;
    }
    
    getProducts() {
        return this.products;
    }
}

// Clase para gestionar la UI
class UIManager {
    constructor(dataManager) {
        this.dataManager = dataManager;
        this.swiper = null;
    }
    
    renderRestaurants(containerId) {
        const container = $(`#${containerId}`);
        const restaurants = this.dataManager.getRestaurants();
        
        restaurants.forEach(restaurant => {
            container.append(restaurant.generateCard());
        });
    }
    
    renderProducts(containerId) {
        const container = $(`#${containerId}`);
        const products = this.dataManager.getProducts();
        
        products.forEach(product => {
            container.append(product.generateCard());
        });
    }
    
    initSwiper() {
        this.swiper = new Swiper('.restaurantSwiper', {
            slidesPerView: 1,
            spaceBetween: 30,
            loop: true,
            pagination: {
                el: '.swiper-pagination',
                clickable: true,
            },
            navigation: {
                nextEl: '.swiper-button-next',
                prevEl: '.swiper-button-prev',
            },
            breakpoints: {
                640: {
                    slidesPerView: 2,
                },
                1024: {
                    slidesPerView: 3,
                },
            },
            autoplay: {
                delay: 3000,
                disableOnInteraction: false,
            }
        });
    }
}

// Clase para manejar la navegación
class NavigationManager {
    constructor() {
        this.navbar = $('#navbar');
        this.mobileMenu = $('#mobileMenu');
        this.init();
    }
    
    init() {
        this.setupScrollEffect();
        this.setupSmoothScroll();
        this.setupMobileMenu();
    }
    
    setupScrollEffect() {
        const self = this;
        $(window).scroll(function() {
            if ($(this).scrollTop() > 50) {
                self.navbar.addClass('scrolled');
            } else {
                self.navbar.removeClass('scrolled');
            }
        });
    }
    
    setupSmoothScroll() {
        const self = this;
        $('.nav-link').click(function(e) {
            e.preventDefault();
            const target = $(this).attr('href');
            $('html, body').animate({
                scrollTop: $(target).offset().top - 80
            }, 800);
            
            self.mobileMenu.slideUp();
        });
    }
    
    setupMobileMenu() {
        const self = this;
        $('#menuToggle').click(function() {
            self.mobileMenu.slideToggle(300);
        });
    }
}

// Clase para manejar animaciones
class AnimationManager {
    constructor() {
        this.init();
    }
    
    init() {
        this.setupScrollAnimations();
        this.setupHoverEffects();
        this.setupLazyLoading();
    }
    
    setupScrollAnimations() {
        function animateOnScroll() {
            $('.fade-in').each(function() {
                const elementTop = $(this).offset().top;
                const viewportBottom = $(window).scrollTop() + $(window).height();
                
                if (elementTop < viewportBottom - 100) {
                    $(this).addClass('animate-in');
                }
            });
        }
        
        $(window).scroll(animateOnScroll);
        animateOnScroll();
    }
    
    setupHoverEffects() {
        $('.card-hover').hover(
            function() {
                $(this).find('.relative.z-10').fadeIn(200);
            },
            function() {
                $(this).find('.relative.z-10').fadeIn(200);
            }
        );
    }
    
    setupLazyLoading() {
        if ('IntersectionObserver' in window) {
            const imageObserver = new IntersectionObserver((entries, observer) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const img = entry.target;
                        img.src = img.dataset.src;
                        img.classList.remove('lazy');
                        imageObserver.unobserve(img);
                    }
                });
            });
            
            document.querySelectorAll('img.lazy').forEach(img => {
                imageObserver.observe(img);
            });
        }
    }
}

// Clase principal de la aplicación
class App {
    constructor() {
        this.dataManager = new DataManager();
        this.uiManager = new UIManager(this.dataManager);
        this.navigationManager = new NavigationManager();
        this.animationManager = new AnimationManager();
        this.weatherAPI = new WeatherAPI();
        this.formManager = null;
        this.galleryManager = null;
    }
    
    init() {
        this.loadData();
        this.setupUI();
        this.setupGallery();
        this.setupForm();
        this.weatherAPI.fetchWeather();
        this.logWelcome();
    }
    
    loadData() {
        // Datos de restaurantes
        const restaurantsData = {
            "restaurantes": [
                {
                    "id": 1,
                    "nombre": "El Fogón Santandereano",
                    "categoria": "Comida Típica",
                    "descripcion": "Auténticos sabores de la región con recetas tradicionales",
                    "precio": "$25.000 - $45.000",
                    "rating": 4.8,
                    "imagen": "Imgs/fogon.jpg"
                },
                {
                    "id": 2,
                    "nombre": "Café Aroma Urbano",
                    "categoria": "Cafetería",
                    "descripcion": "Café de especialidad y repostería artesanal",
                    "precio": "$8.000 - $25.000",
                    "rating": 4.9,
                    "imagen": "Imgs/cafe.avif"
                },
                {
                    "id": 3,
                    "nombre": "La Parrilla Gourmet",
                    "categoria": "Carnes",
                    "descripcion": "Las mejores carnes a la parrilla con sazón casera",
                    "precio": "$35.000 - $80.000",
                    "rating": 4.7,
                    "imagen": "imgs/parrilla.jpg"
                },
                {
                    "id": 4,
                    "nombre": "Sushi & Roll",
                    "categoria": "Japonesa",
                    "descripcion": "Experiencia japonesa con ingredientes frescos",
                    "precio": "$30.000 - $60.000",
                    "rating": 4.6,
                    "imagen": "imgs/sushi-roll.jpg"
                },
                {
                    "id": 5,
                    "nombre": "Pizzería Bella Italia",
                    "categoria": "Italiana",
                    "descripcion": "Pizzas artesanales con masa madre e ingredientes importados",
                    "precio": "$28.000 - $55.000",
                    "rating": 4.8,
                    "imagen": "imgs/pizza.webp"
                }
            ]
        };
        
        // Datos de productos
        const productsData = {
            "productos": [
                {
                    "id": 1,
                    "nombre": "Bandeja Paisa",
                    "descripcion": "Plato tradicional con todos sus acompañantes",
                    "precio": "$35.000",
                    "imagen": "Imgs/bandejapaisa.gif"
                },
                {
                    "id": 2,
                    "nombre": "Hormigas Culonas",
                    "descripcion": "Delicia santandereana, tostadas al momento",
                    "precio": "$15.000",
                    "imagen": "Imgs/hormigas.jpg"
                },
                {
                    "id": 3,
                    "nombre": "Obleas Artesanales",
                    "descripcion": "Con arequipe, queso y mora",
                    "precio": "$8.000",
                    "imagen": "Imgs/obleas.avif"
                },
                {
                    "id": 4,
                    "nombre": "Mute Santandereano",
                    "descripcion": "Sopa tradicional con variedad de carnes y granos",
                    "precio": "$22.000",
                    "imagen": "Imgs/mute.gif"
                },
                {
                    "id": 5,
                    "nombre": "Café Premium",
                    "descripcion": "Café de origen 100% colombiano",
                    "precio": "$5.000",
                    "imagen": "Imgs/cafe-2.webp"
                },
                {
                    "id": 6,
                    "nombre": "Arepa Santandereana",
                    "descripcion": "Arepa de maíz amarillo con chicharrón",
                    "precio": "$12.000",
                    "imagen": "Imgs/arepa.webp"
                }
            ]
        };
        
        this.dataManager.loadRestaurants(restaurantsData);
        this.dataManager.loadProducts(productsData);
    }
    
    setupUI() {
        this.uiManager.renderRestaurants('restaurantCards');
        this.uiManager.renderProducts('productGrid');
        this.uiManager.initSwiper();
    }
    
    setupGallery() {
        // Crear contenedor de galería si no existe
        if ($('#galleryGrid').length === 0) {
            $('#galeria .container > div').attr('id', 'galleryGrid');
        }
        
        this.galleryManager = new GalleryManager('galleryGrid');
        
        // Datos de la galería
        const galleryImages = [
            { src: 'Imgs/bandejapaisa.gif', alt: 'Bandeja Paisa', title: 'Bandeja Paisa' },
            { src: 'Imgs/hormigas.jpg', alt: 'Hormigas Culonas', title: 'Hormigas Culonas' },
            { src: 'Imgs/obleas.avif', alt: 'Obleas Artesanales', title: 'Obleas Artesanales' },
            { src: 'Imgs/mute.gif', alt: 'Mute Santandereano', title: 'Mute Santandereano' },
            { src: 'Imgs/cafe-2.webp', alt: 'Café Premium', title: 'Café Premium' },
            { src: 'Imgs/arepa.webp', alt: 'Arepa Santandereana', title: 'Arepa Santandereana' },
            { src: 'Imgs/fogon.jpg', alt: 'El Fogón Santandereano', title: 'El Fogón Santandereano' },
            { src: 'Imgs/sushi-roll.jpg', alt: 'Sushi & Roll', title: 'Sushi & Roll' }
        ];
        
        this.galleryManager.loadFromData(galleryImages);
    }
    
    setupForm() {
        this.formManager = new FormManager('contactForm', 'formSuccess');
    }
    
    logWelcome() {
        console.log('%c🍽️ Sabores de Bucaramanga', 'color: #6b7280; font-size: 20px; font-weight: bold;');
        console.log('%cProyecto Final - Diseño Web Avanzado', 'color: #9ca3af; font-size: 14px;');
        console.log('%cTecnologías: HTML5, CSS3, JavaScript, jQuery, Tailwind, Swiper.js', 'color: #d1d5db; font-size: 12px;');
        console.log('%cArquitectura: POO con clases modulares', 'color: #10b981; font-size: 12px;');
    }
}

// ==================== INICIALIZACIÓN ====================

$(document).ready(function() {
    const app = new App();
    app.init();
});