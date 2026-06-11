export interface ContactMessage {
  id: number;
  sender: number;
  sender_name: string;
  sender_email: string;
  sender_phone: string;
  house: number;
  house_title: string;
  message: string;
  sent_at: string;
  is_read: boolean;
}
