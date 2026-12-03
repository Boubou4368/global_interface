import AstalNotifd from "gi://AstalNotifd";
import Gtk from "gi://Gtk?version=4.0";
import Gio from "gi://Gio";
import Pango from "gi://Pango";
import GLib from "gi://GLib?version=2.0";
import Gdk from "gi://Gdk?version=4.0";


export class Notifications_view {
    notifications : Map<number,AstalNotifd.Notification>;
    revealers : Map<number , Gtk.Revealer>
    pile_visual : Gtk.Box;
    
    constructor(){
        console.log("creation notifications_view")

        this.notifications = new Map()
        this.revealers = new Map()
        this.pile_visual = new Gtk.Box({
            orientation: Gtk.Orientation.VERTICAL, // Pense à le préciser si tu veux empiler titre et contenu
            valign: Gtk.Align.START, // Empêche l'étirement vertical imposé par le parent
            halign: Gtk.Align.START, // Empêche l'étirement horizontal
            hexpand: false,
            vexpand: false,
        })
    }

    add_notifcation(id : number , notification : AstalNotifd.Notification){
        if (this.notifications.has(id)){
            console.log(`id de notif deja present ${id}`)
            return
        }
        console.log(`ajout de la notification ${id}`)
        this.notifications.set(id , notification)
        const core = this.build_notifications(id, notification)
        // this.update_view()
        const revealer = new Gtk.Revealer({
            transition_type : Gtk.RevealerTransitionType.SLIDE_DOWN,
            transition_duration : 250,
            reveal_child: false
        })
        revealer.set_child(core);

        this.revealers.set(id, revealer)
        this.pile_visual.append(revealer)

        GLib.idle_add(GLib.PRIORITY_DEFAULT, () => {
            revealer.reveal_child = true;
            return GLib.SOURCE_REMOVE;
        });
    }

    remove_notification(id : number){
        // TODO
        const revealer = this.revealers.get(id)
        if (!revealer) {
            this.notifications.delete(id);
            return;
        }

        const handlerId = revealer.connect("notify::child-revealed", () => {
            if (!revealer.child_revealed) {
                revealer.disconnect(handlerId);
                this.pile_visual.remove(revealer);
                this.revealers.delete(id);
                this.notifications.delete(id);
            }
        });
        revealer.reveal_child = false;
    }

    build_notifications(id : number, notification : AstalNotifd.Notification){    
        const core = new Gtk.Box({
            orientation : Gtk.Orientation.HORIZONTAL,
            css_classes: ["notification"],
        })

        const dummy = new Gtk.Box({
            orientation : Gtk.Orientation.VERTICAL,
            hexpand: true,
            vexpand: false,
        })
        let s : string = "";
        if (notification?.summary.length > 25) {
            s = notification?.summary.substring(0,22) + "..."
        }else{
            s = notification?.summary
        }
        const titre = new Gtk.Label({
            label : s ?? "",
            halign: Gtk.Align.START,
            xalign: 0,
            wrap: true,
            wrap_mode: Gtk.WrapMode.WORD_CHAR as never,
            css_classes : ["title"],
        });
        let c : string = notification?.get_body();
        // if (n[1]?.get_body().length > 25) {
        //     c = n[1]?.get_body().substring(0,22) + "..."
        // }else{
        //     c = n[1]?.get_body()
        // }

        const content = new Gtk.Label({
            halign: Gtk.Align.START,
            xalign: 0,
            wrap: true,
            wrap_mode: Pango.WrapMode.WORD_CHAR as never,
            ellipsize: Pango.EllipsizeMode.END,
            lines: 4,
            use_markup: true,
        });

        try {
            content.set_markup(c);
        } catch {
            content.use_markup = false;
            content.set_text(c);
        }
        
        content.connect("activate-link", (_label,uri: string)=> {
            try {
                const safeUri = uri.replace(/'/g, "'\\''");
                GLib.spawn_command_line_async(`hyprctl dispatch exec "xdg-open '${safeUri}'"`);
                // this.remove_notification(n[0])
                return true;
            }catch (e){
                console.error("Cannot open the link : ", uri , e);
            }
        })


        const imagePath = notification?.get_image();
        const icon = new Gtk.Image({
            css_classes: ["icon-notification"],
            pixel_size: 38,
            halign: Gtk.Align.END,
            valign: Gtk.Align.CENTER,
            hexpand: false,
            vexpand: false,
            visible: Boolean(imagePath),
        });

        if (imagePath) {
            icon.set_from_file(imagePath);
        }


        const gesture = new Gtk.GestureClick()
        gesture.set_button(Gdk.BUTTON_SECONDARY)
        gesture.connect("pressed",()=>{
            console.log("suppression de :", id)
            this.remove_notification(id)
        })

        core.add_controller(gesture)

        dummy.append(titre)
        dummy.append(content);
        core.append(dummy);
        core.append(icon);


        return core
    }
}