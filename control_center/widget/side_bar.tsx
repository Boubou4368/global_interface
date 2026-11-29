import { Astal } from "ags/gtk4"
import app from "ags/gtk4/app"
import Gtk from "gi://Gtk?version=4.0";
import { createPoll, interval} from "ags/time"
// import Notifications from "./notifications"
// import * as moment from 'moment';


export default function side_bar(monitor_number : number,component : Gtk.Box) {
    const days = ["Dimanche","Lundi", "Mardi","Mercredi","Jeudi","Vendredi","Samedi","Dimanche"]
    const months = ["Janvier","Février", "Mars","Avril","Mai", "Juin","Juillet","Août","Septembre","Octobre","Novembre","Décembre"]
    const scroll = new Gtk.ScrolledWindow({
        hscrollbar_policy: Gtk.PolicyType.NEVER,
        vscrollbar_policy: Gtk.PolicyType.AUTOMATIC,
        propagate_natural_height: false,
        propagate_natural_width: false,
        height_request: 975,
        hexpand: true,
        vexpand: true,
    });
    scroll.set_child(component);

    const date = new Date()
    const date_label : Gtk.Label = new Gtk.Label({
        halign : Gtk.Align.END,
        css_classes : ["date_box"]
    });

    const timer = interval(36000, () => {
        date_label.label = `${days[date.getDay()]} ${date.getUTCDate()} ${months[date.getMonth()]}`
    })

    return (
    <window
        name={`side-bar-popup`}
        application={app}
        visible={false}
        anchor={Astal.WindowAnchor.TOP | Astal.WindowAnchor.BOTTOM | Astal.WindowAnchor.RIGHT}
        class="side_bar"
        namespace="side_bar"
        marginRight={13}
        marginTop={13}
        marginBottom={13}
        monitor={monitor_number}
    >
        <box orientation={Gtk.Orientation.VERTICAL} hexpand={false} vexpand={true}class="box_debug">
            {date_label}
            {scroll}
        </box>
    </window>
    )
}