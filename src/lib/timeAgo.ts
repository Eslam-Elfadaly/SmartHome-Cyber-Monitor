// "4 min ago", "1 h ago", "Yesterday, 21:14", "20 Nov, 09:30"
export const timeAgo = (iso: string): string => {
    const date = new Date(iso);
    const minutes = Math.max(0, Math.round((Date.now() - date.getTime()) / 60000));

    if(minutes < 1) return 'Just now';
    if(minutes < 60) return `${minutes} min ago`;
    if(minutes < 60 * 12) return `${Math.floor(minutes / 60)} h ago`;

    const time = date.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });
    const yesterday = new Date(Date.now() - 24 * 60 * 60 * 1000);
    if(date.toDateString() === new Date().toDateString()) return `Today, ${time}`;
    if(date.toDateString() === yesterday.toDateString()) return `Yesterday, ${time}`;
    return `${date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}, ${time}`;
}
