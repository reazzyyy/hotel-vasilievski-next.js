export type MenuItem =
    | { type: 'link'; label: string; href: string }
    | { type: 'dropdown'; label: string; items: { label: string; href: string }[] };

export const MENU: MenuItem[] = [
    {
        type: 'dropdown',
        label: 'Отель',
        items: [
            { label: 'Об отеле', href: '#1' },
            { label: 'События', href: '#2' },
            { label: 'Фотогалерея', href: '#3' },
        ],
    },
    {
        type: 'dropdown',
        label: 'Номера',
        items: [
            { label: 'Стандарт', href: '#5' },
            { label: 'Люкс', href: '#6' },
        ],
    },
    { type: 'link', label: 'Акции', href: '#6' },
    {
        type: 'dropdown',
        label: 'Ресторан',
        items: [
            { label: 'Меню', href: '#restaurant-menu' },
            { label: 'Бронирование столика', href: '#restaurant-booking' },
            { label: 'Банкеты', href: '#banquets' },
            { label: 'Фотогалерея ресторана', href: '#restaurant-gallery' },
        ],
    },
    {
        type: 'dropdown',
        label: 'Досуг',
        items: [
            { label: 'Афиша мероприятий', href: '#events' },
            { label: 'Экскурсии', href: '#tours' },
            { label: 'Для детей', href: '#kids' },
            { label: 'Игровая зона', href: '#play-zone' },
        ],
    },
    {
        type: 'dropdown',
        label: 'Спа',
        items: [
            { label: 'SPA-программы', href: '#spa-programs' },
            { label: 'Массаж', href: '#massage' },
            { label: 'Сауна', href: '#sauna' },
            { label: 'Косметология', href: '#cosmetology' },
            { label: 'Бассейн', href: '#pool' },
        ],
    },
    {
        type: 'dropdown',
        label: 'Корпоративы',
        items: [
            { label: 'Залы для мероприятий', href: '#conference-halls' },
            { label: 'Тимбилдинг', href: '#teambuilding' },
            { label: 'Кейтеринг', href: '#catering' },
            { label: 'Корпоративные предложения', href: '#corporate-deals' },
        ],
    },
    { type: 'link', label: 'Контакты', href: '#r' },
];
