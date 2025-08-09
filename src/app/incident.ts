import { IncidentTypes } from "./incident-types";

export class Incident {
    incidentId!:string;
    incidentDate?:Date;
    reportDate?:Date;
    incidentReportedByUserId?:number;
    incidentTypes?:IncidentTypes;
    resolutionETA?:Date;
    investigatedByUserId?:number;
    incidentSummary?:string;
    incidentDetails?:string;
    bookingId?:number;
    status?:string;


}
