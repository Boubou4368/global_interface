import Notifd from "gi://AstalNotifd";
import AstalNotifd from "gi://AstalNotifd";

export type Notification_callback = {
    on_notified : (id : number ,notification : AstalNotifd.Notification,is_update : boolean) => void
    // is_resolve
}

export class Notifications_listener{
    notifd = Notifd.get_default();

    constructor(callback : Notification_callback){
        console.log("creation notification_listener");

        this.notifd.connect("notified", (_, id: number) => {
            const notification = this.notifd.get_notification(id);
            if (!notification) return;
            callback.on_notified(id, notification,false)
        })
    }
}