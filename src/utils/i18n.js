const db = require('./database');
const config = require('../configs/config');

const locales = {
    ru: {
        'TICKET_PANEL_TITLE': '🎫 Система тикетов',
        'TICKET_PANEL_DESC': 'Нажмите кнопку ниже, чтобы создать тикет.\nАдминистрация ответит вам максимально быстро.',
        'CREATE_TICKET_BTN': 'Создать тикет',
        'ALREADY_HAVE_TICKET': 'У вас уже есть активный тикет или заявка.',
        'BLACKLISTED': 'Вы заблокированы в системе тикетов.',
        'MODAL_TITLE': 'Создание тикета',
        'MODAL_SUBJECT': 'Заголовок',
        'MODAL_SUBJECT_PLACEHOLDER': 'Введите тему тикета',
        'MODAL_DESC': 'Описание',
        'MODAL_DESC_PLACEHOLDER': 'Опишите проблему подробно',
        'APPLICATION_SENT': 'Ваша заявка отправлена администрации на рассмотрение.',
        'NEW_APPLICATION_TITLE': '📨 Новая заявка',
        'USER': '👤 Пользователь',
        'TICKET_ID': '🆔 ID Тикета',
        'TYPE': '📁 Тип',
        'SUBJECT': '📌 Заголовок',
        'DESCRIPTION': '📝 Описание',
        'ACCEPT': 'Принять',
        'REJECT': 'Отклонить',
        'PROFILE': 'Профиль',
        'HISTORY': 'История',
        'TICKET_CREATED_TITLE': '🎫 Тикет создан',
        'TICKET_CREATED_DESC': 'Добро пожаловать в ваш тикет. Администрация скоро свяжется с вами.',
        'CLOSE': 'Закрыть',
        'ADD': 'Добавить',
        'RENAME': 'Переименовать',
        'EXPORT': 'Экспорт',
        'DELETE': 'Удалить',
        'TICKET_CLOSED': '🔒 Тикет закрыт',
        'REJECTED_DM': 'Администратор отклонил вашу заявку',
        'REASON': '📝 Причина'
    },
    en: {
        'TICKET_PANEL_TITLE': '🎫 Ticket System',
        'TICKET_PANEL_DESC': 'Click the button below to create a ticket.\nThe staff will respond as soon as possible.',
        'CREATE_TICKET_BTN': 'Create Ticket',
        'ALREADY_HAVE_TICKET': 'You already have an active ticket or application.',
        'BLACKLISTED': 'You are blacklisted from the ticket system.',
        'MODAL_TITLE': 'Create Ticket',
        'MODAL_SUBJECT': 'Subject',
        'MODAL_SUBJECT_PLACEHOLDER': 'Enter ticket subject',
        'MODAL_DESC': 'Description',
        'MODAL_DESC_PLACEHOLDER': 'Describe your problem in detail',
        'APPLICATION_SENT': 'Your application has been sent to the staff for review.',
        'NEW_APPLICATION_TITLE': '📨 New Application',
        'USER': '👤 User',
        'TICKET_ID': '🆔 Ticket ID',
        'TYPE': '📁 Type',
        'SUBJECT': '📌 Subject',
        'DESCRIPTION': '📝 Description',
        'ACCEPT': 'Accept',
        'REJECT': 'Reject',
        'PROFILE': 'Profile',
        'HISTORY': 'History',
        'TICKET_CREATED_TITLE': '🎫 Ticket Created',
        'TICKET_CREATED_DESC': 'Welcome to your ticket. The staff will be with you shortly.',
        'CLOSE': 'Close',
        'ADD': 'Add Member',
        'RENAME': 'Rename',
        'EXPORT': 'Export',
        'DELETE': 'Delete',
        'TICKET_CLOSED': '🔒 Ticket Closed',
        'REJECTED_DM': 'An administrator has rejected your application',
        'REASON': '📝 Reason'
    }
};

module.exports = {
    async t(guildId, key) {
        const settings = await db.settings.get(guildId) || {};
        const lang = settings.language || 'ru';
        return locales[lang][key] || key;
    }
};
