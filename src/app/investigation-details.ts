import { Incident } from "./incident";

export class InvestigationDetails {
    investigationId!:number;
    findings!:string;
    suggestion!:string;
    investigationDate!:Date;

    incident!:Incident;
    


    // constructor(investigationId:number,
    //     finding:string,
    //     suggestion:string,
    //     investigationDate:Date,
    //     incidentsincidentId:Incident)
    // {
    //     this.investigationId=investigationId;
    //     this.finding=finding;
    //     this.suggestion=suggestion;
    //     this.investigationDate=investigationDate;
    //     this.incidentsincidentId=incidentsincidentId;
    // }
}
