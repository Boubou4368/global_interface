class Notification {
    title : string;
    content : string;
    icon_path : string;
    id : number;
    timestamp : number;
    urgency_level : string;
    url : string;

    constructor(title:string,content : string, icon_path:string, id : number, timestamp: number, urgency_level:string, url:string) {
        this.title = title;
        this.content = content;
        this.icon_path = icon_path;
        this.id = id;
        this.timestamp = timestamp;
        this.urgency_level = urgency_level;
        this.url = url
    }

}