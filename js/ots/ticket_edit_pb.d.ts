// package: ots
// file: ots/ticket_edit.proto

import * as jspb from "google-protobuf";
import * as google_protobuf_timestamp_pb from "google-protobuf/google/protobuf/timestamp_pb";
import * as ots_enum_enums_pb from "../ots/enum/enums_pb";
import * as ots_commons_pb from "../ots/commons_pb";
import * as ots_ticket_pb from "../ots/ticket_pb";

export class TicketEdit extends jspb.Message {
  getId(): string;
  setId(value: string): void;

  getSequenceId(): number;
  setSequenceId(value: number): void;

  hasTimestamp(): boolean;
  clearTimestamp(): void;
  getTimestamp(): google_protobuf_timestamp_pb.Timestamp | undefined;
  setTimestamp(value?: google_protobuf_timestamp_pb.Timestamp): void;

  getAcceptOddsChange(): ots_enum_enums_pb.AcceptOddsChangeMap[keyof ots_enum_enums_pb.AcceptOddsChangeMap];
  setAcceptOddsChange(value: ots_enum_enums_pb.AcceptOddsChangeMap[keyof ots_enum_enums_pb.AcceptOddsChangeMap]): void;

  getRemoveSelectionsMap(): jspb.Map<string, TicketEditSelection>;
  clearRemoveSelectionsMap(): void;
  getAddSelectionsMap(): jspb.Map<string, TicketEditSelection>;
  clearAddSelectionsMap(): void;
  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): TicketEdit.AsObject;
  static toObject(includeInstance: boolean, msg: TicketEdit): TicketEdit.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: TicketEdit, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): TicketEdit;
  static deserializeBinaryFromReader(message: TicketEdit, reader: jspb.BinaryReader): TicketEdit;
}

export namespace TicketEdit {
  export type AsObject = {
    id: string,
    sequenceId: number,
    timestamp?: google_protobuf_timestamp_pb.Timestamp.AsObject,
    acceptOddsChange: ots_enum_enums_pb.AcceptOddsChangeMap[keyof ots_enum_enums_pb.AcceptOddsChangeMap],
    removeSelectionsMap: Array<[string, TicketEditSelection.AsObject]>,
    addSelectionsMap: Array<[string, TicketEditSelection.AsObject]>,
  }
}

export class TicketEditState extends jspb.Message {
  getId(): string;
  setId(value: string): void;

  getSequenceId(): number;
  setSequenceId(value: number): void;

  getStatus(): ots_enum_enums_pb.AcceptanceStatusMap[keyof ots_enum_enums_pb.AcceptanceStatusMap];
  setStatus(value: ots_enum_enums_pb.AcceptanceStatusMap[keyof ots_enum_enums_pb.AcceptanceStatusMap]): void;

  hasRejectReason(): boolean;
  clearRejectReason(): void;
  getRejectReason(): TicketEditRejectReason | undefined;
  setRejectReason(value?: TicketEditRejectReason): void;

  getSelectionInfoMap(): jspb.Map<string, ots_commons_pb.TicketSelectionRejectReason>;
  clearSelectionInfoMap(): void;
  getTotalOdds(): number;
  setTotalOdds(value: number): void;

  getAutoAcceptedOddsMap(): jspb.Map<string, ots_ticket_pb.AutoAcceptedOdds>;
  clearAutoAcceptedOddsMap(): void;
  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): TicketEditState.AsObject;
  static toObject(includeInstance: boolean, msg: TicketEditState): TicketEditState.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: TicketEditState, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): TicketEditState;
  static deserializeBinaryFromReader(message: TicketEditState, reader: jspb.BinaryReader): TicketEditState;
}

export namespace TicketEditState {
  export type AsObject = {
    id: string,
    sequenceId: number,
    status: ots_enum_enums_pb.AcceptanceStatusMap[keyof ots_enum_enums_pb.AcceptanceStatusMap],
    rejectReason?: TicketEditRejectReason.AsObject,
    selectionInfoMap: Array<[string, ots_commons_pb.TicketSelectionRejectReason.AsObject]>,
    totalOdds: number,
    autoAcceptedOddsMap: Array<[string, ots_ticket_pb.AutoAcceptedOdds.AsObject]>,
  }
}

export class TicketEditSelection extends jspb.Message {
  getId(): string;
  setId(value: string): void;

  getOdds(): number;
  setOdds(value: number): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): TicketEditSelection.AsObject;
  static toObject(includeInstance: boolean, msg: TicketEditSelection): TicketEditSelection.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: TicketEditSelection, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): TicketEditSelection;
  static deserializeBinaryFromReader(message: TicketEditSelection, reader: jspb.BinaryReader): TicketEditSelection;
}

export namespace TicketEditSelection {
  export type AsObject = {
    id: string,
    odds: number,
  }
}

export class TicketEditRejectReason extends jspb.Message {
  getCode(): TicketEditRejectReason.CodeMap[keyof TicketEditRejectReason.CodeMap];
  setCode(value: TicketEditRejectReason.CodeMap[keyof TicketEditRejectReason.CodeMap]): void;

  getMessage(): string;
  setMessage(value: string): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): TicketEditRejectReason.AsObject;
  static toObject(includeInstance: boolean, msg: TicketEditRejectReason): TicketEditRejectReason.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: TicketEditRejectReason, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): TicketEditRejectReason;
  static deserializeBinaryFromReader(message: TicketEditRejectReason, reader: jspb.BinaryReader): TicketEditRejectReason;
}

export namespace TicketEditRejectReason {
  export type AsObject = {
    code: TicketEditRejectReason.CodeMap[keyof TicketEditRejectReason.CodeMap],
    message: string,
  }

  export interface CodeMap {
    CODE_UNSPECIFIED: 0;
    CODE_INTERNAL: 1;
    CODE_INVALID_ARGUMENT: 2;
    CODE_NOT_FOUND: 3;
    CODE_NOT_EDITABLE: 4;
    CODE_STALE_SEQUENCE_ID: 5;
    CODE_SELECTIONS_NOT_ACCEPTABLE: 6;
    CODE_NOT_ACCEPTABLE: 7;
    CODE_LIABILITY_LIMIT_EXCEEDED: 8;
  }

  export const Code: CodeMap;
}

