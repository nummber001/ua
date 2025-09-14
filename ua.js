/* Lampa plugin: 🇺🇦 Українське онлайн (Меню для всіх українських джерел) Автор: chatgpt Опис: Кнопка в меню Лампи, яка відкриває всі стабільні джерела з українською озвучкою (bwa, Showi, Lampac тощо). */ (function(){ 'use strict';

var plugin = {
    name: 'uk_sources_menu',
    title: '🇺🇦 Українське онлайн',
    version: '1.0',
    author: 'chatgpt',
    type: 'menu',
    icon: 'https://upload.wikimedia.org/wikipedia/commons/4/49/Flag_of_Ukraine.svg'
};

function component(){
    var menu = new Lampa.Component.Menu({
        title: plugin.title,
        items: [
            {title: 'BWA', action: function(){ Lampa.Controller.toggle('bwa'); }},
            {title: 'Showi', action: function(){ Lampa.Controller.toggle('showi'); }},
            {title: 'Lampac', action: function(){ Lampa.Controller.toggle('lampac'); }},
            // можна додавати інші плагіни аналогічно
        ]
    });

    this.create = function(){
        menu.append();
    };

    this.destroy = function(){
        menu.destroy();
    };
}

plugin.component = component;

function register(){
    if(window.Lampa && Lampa.addPlugin){
        Lampa.addPlugin(plugin);
        console.log('UK Sources Menu plugin registered');
    } else {
        window.UkSourcesMenu = plugin;
    }
}

setTimeout(register, 50);

})();

