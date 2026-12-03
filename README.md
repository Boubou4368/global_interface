# Classes 
## Notification

```mermaid
classDiagram
    class Notfication{
        title : string
        content : string 
        icon_path : string
        id : number
        timestamp : number
        urgency_level : string
        url : string
        app_name : string

        constructor()
    }
```

```typescript
import { execAsync } from "ags/process"; // ou "astal/process" selon ta version

async function getDunstHistory() {
    try {
        // Exécution asynchrone de dunstctl
        const output = await execAsync("dunstctl history");
        
        // dunstctl history renvoie directement un objet JSON valide
        const historyData = JSON.parse(output);
        
        // Les notifications sont stockées dans data[0]
        const notifications = historyData.data[0];
        
        console.log(`Nombre de notifications : ${notifications.length}`);
        
        notifications.forEach((notif: any) => {
            console.log(`App: ${notif.appname.data} | Titre: ${notif.summary.data}`);
        });

        return notifications;
    } catch (error) {
        console.error("Erreur lors de la récupération de l'historique Dunst :", error);
        return [];
    }
}
```
voire comment faire un *enum* pour le urgency_level

---

## Notfications :

- notifications push, en haut de l'écran. il faudrai surement fixer les tailles des modules de ma status bar.
- fusionner mon player de musique avec mes notifications.
- ajouter les boutons d'alimentation dans la *side bar*.
- Gérer les sorties sons depuis la *side bar*.
Tout part de `app.ts` qui declange deux *controllers* `notifications_controller.ts` et `media_controller.ts`

```mermaid
sequenceDiagram
    app.ts->>media_controller.ts:
    app.ts->>notifications_controller.ts:
```

```mermaid
classDiagram
    note for Notification "Class notification de *ags/astal*"
    Notifications_controller*--Notifications_view
    Notifications_listener-->Notification
    Notifications_controller*--Notifications_listener

    class Notifications_controller {
        process : Notification_listener
        view : Notification_view

        launch_listen()
        stop_listen()
    }

    class Notification{
        summary 
        app_name
        time
        body
        icon_path
    }

    class Notifications_view{
        notifications : list[Notification]

        add_notification()
        remove_notification()
    }

    class Notifications_listener {
        notifications_listener()
    }
```

**launch_listen** : créer un process qui écoute D-Bus pour avoir les notifs
