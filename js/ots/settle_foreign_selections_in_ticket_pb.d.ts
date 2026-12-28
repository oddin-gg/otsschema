// package: ots
// file: ots/settle_foreign_selections_in_ticket.proto

import * as jspb from "google-protobuf";
import * as google_protobuf_timestamp_pb from "google-protobuf/google/protobuf/timestamp_pb";
import * as google_protobuf_wrappers_pb from "google-protobuf/google/protobuf/wrappers_pb";
import * as ots_enum_enums_pb from "../ots/enum/enums_pb";
import * as ots_commons_pb from "../ots/commons_pb";

export class SettleForeignSelectionsInTicketRequest extends jspb.Message {
  getId(): string;
  setId(value: string): void;

  hasFinalOdds(): boolean;
  clearFinalOdds(): void;
  getFinalOdds(): google_protobuf_wrappers_pb.UInt64Value | undefined;
  setFinalOdds(value?: google_protobuf_wrappers_pb.UInt64Value): void;

  hasTimestamp(): boolean;
  clearTimestamp(): void;
  getTimestamp(): google_protobuf_timestamp_pb.Timestamp | undefined;
  setTimestamp(value?: google_protobuf_timestamp_pb.Timestamp): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): SettleForeignSelectionsInTicketRequest.AsObject;
  static toObject(includeInstance: boolean, msg: SettleForeignSelectionsInTicketRequest): SettleForeignSelectionsInTicketRequest.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: SettleForeignSelectionsInTicketRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): SettleForeignSelectionsInTicketRequest;
  static deserializeBinaryFromReader(message: SettleForeignSelectionsInTicketRequest, reader: jspb.BinaryReader): SettleForeignSelectionsInTicketRequest;
}

export namespace SettleForeignSelectionsInTicketRequest {
  export type AsObject = {
    id: string,
    finalOdds?: google_protobuf_wrappers_pb.UInt64Value.AsObject,
    timestamp?: google_protobuf_timestamp_pb.Timestamp.AsObject,
  }
}

export class SettleForeignSelectionsInTicketResponse extends jspb.Message {
  getStatus(): ots_enum_enums_pb.AcceptanceStatusMap[keyof ots_enum_enums_pb.AcceptanceStatusMap];
  setStatus(value: ots_enum_enums_pb.AcceptanceStatusMap[keyof ots_enum_enums_pb.AcceptanceStatusMap]): void;

  hasReason(): boolean;
  clearReason(): void;
  getReason(): ots_commons_pb.Reason | undefined;
  setReason(value?: ots_commons_pb.Reason): void;

  getSequenceId(): number;
  setSequenceId(value: number): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): SettleForeignSelectionsInTicketResponse.AsObject;
  static toObject(includeInstance: boolean, msg: SettleForeignSelectionsInTicketResponse): SettleForeignSelectionsInTicketResponse.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: SettleForeignSelectionsInTicketResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): SettleForeignSelectionsInTicketResponse;
  static deserializeBinaryFromReader(message: SettleForeignSelectionsInTicketResponse, reader: jspb.BinaryReader): SettleForeignSelectionsInTicketResponse;
}

export namespace SettleForeignSelectionsInTicketResponse {
  export type AsObject = {
    status: ots_enum_enums_pb.AcceptanceStatusMap[keyof ots_enum_enums_pb.AcceptanceStatusMap],
    reason?: ots_commons_pb.Reason.AsObject,
    sequenceId: number,
  }
}

