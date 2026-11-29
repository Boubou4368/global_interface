// import { notifications_listener } from "../services/notification_listener"
// import Notifd from "gi://AstalNotifd";
import {Notifications_listener,Notification_callback } from "../services/notification_listener"
import { Notifications_view } from "../views/Notifications_view";
import AstalNotifd from "gi://AstalNotifd";

export class Notifications_controller {
    process : Notifications_listener;
    view : Notifications_view;
    map_notifications : Map<number,AstalNotifd.Notification>

    constructor(){
        this.map_notifications = new Map()
        this.view = new Notifications_view()
        this.process = new Notifications_listener({
            on_notified: (id, notification, is_update) => {
                // console.log(`titre ${notification.summary}`)
                // console.log(`contenue ${notification?.get_body()}`)
                // console.log(`application ${notification?.get_app_name()}`)
                // console.log(`timestamp ${notification?.get_time()}`)
                // console.log(`icon_path ${notification?.get_image()}`)
                this.view.add_notifcation(id, notification);
            }
        })
        
    }

    // launch_listen(){
    //     console.log("tentative de creation du process");
    //     this.process
    // }
}
