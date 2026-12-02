import type { NotificationMessage } from '../NotificationMessage/NotificationMessage.type';
export interface ConfirmationMessage extends Omit<NotificationMessage, 'type'> {
    type: 'confirmation';
}
//# sourceMappingURL=ConfirmationMessage.type.d.ts.map