import type * as runtime from "@prisma/client/runtime/client";
import type * as $Enums from "../enums.js";
import type * as Prisma from "../internal/prismaNamespace.js";
export type StaffAttendanceModel = runtime.Types.Result.DefaultSelection<Prisma.$StaffAttendancePayload>;
export type AggregateStaffAttendance = {
    _count: StaffAttendanceCountAggregateOutputType | null;
    _avg: StaffAttendanceAvgAggregateOutputType | null;
    _sum: StaffAttendanceSumAggregateOutputType | null;
    _min: StaffAttendanceMinAggregateOutputType | null;
    _max: StaffAttendanceMaxAggregateOutputType | null;
};
export type StaffAttendanceAvgAggregateOutputType = {
    workingMinutes: number | null;
};
export type StaffAttendanceSumAggregateOutputType = {
    workingMinutes: number | null;
};
export type StaffAttendanceMinAggregateOutputType = {
    id: string | null;
    staffId: string | null;
    workDate: Date | null;
    shiftCode: string | null;
    checkInAt: Date | null;
    checkOutAt: Date | null;
    workingMinutes: number | null;
    status: $Enums.AttendanceStatus | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type StaffAttendanceMaxAggregateOutputType = {
    id: string | null;
    staffId: string | null;
    workDate: Date | null;
    shiftCode: string | null;
    checkInAt: Date | null;
    checkOutAt: Date | null;
    workingMinutes: number | null;
    status: $Enums.AttendanceStatus | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type StaffAttendanceCountAggregateOutputType = {
    id: number;
    staffId: number;
    workDate: number;
    shiftCode: number;
    checkInAt: number;
    checkOutAt: number;
    workingMinutes: number;
    status: number;
    createdAt: number;
    updatedAt: number;
    _all: number;
};
export type StaffAttendanceAvgAggregateInputType = {
    workingMinutes?: true;
};
export type StaffAttendanceSumAggregateInputType = {
    workingMinutes?: true;
};
export type StaffAttendanceMinAggregateInputType = {
    id?: true;
    staffId?: true;
    workDate?: true;
    shiftCode?: true;
    checkInAt?: true;
    checkOutAt?: true;
    workingMinutes?: true;
    status?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type StaffAttendanceMaxAggregateInputType = {
    id?: true;
    staffId?: true;
    workDate?: true;
    shiftCode?: true;
    checkInAt?: true;
    checkOutAt?: true;
    workingMinutes?: true;
    status?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type StaffAttendanceCountAggregateInputType = {
    id?: true;
    staffId?: true;
    workDate?: true;
    shiftCode?: true;
    checkInAt?: true;
    checkOutAt?: true;
    workingMinutes?: true;
    status?: true;
    createdAt?: true;
    updatedAt?: true;
    _all?: true;
};
export type StaffAttendanceAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.StaffAttendanceWhereInput;
    orderBy?: Prisma.StaffAttendanceOrderByWithRelationInput | Prisma.StaffAttendanceOrderByWithRelationInput[];
    cursor?: Prisma.StaffAttendanceWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | StaffAttendanceCountAggregateInputType;
    _avg?: StaffAttendanceAvgAggregateInputType;
    _sum?: StaffAttendanceSumAggregateInputType;
    _min?: StaffAttendanceMinAggregateInputType;
    _max?: StaffAttendanceMaxAggregateInputType;
};
export type GetStaffAttendanceAggregateType<T extends StaffAttendanceAggregateArgs> = {
    [P in keyof T & keyof AggregateStaffAttendance]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateStaffAttendance[P]> : Prisma.GetScalarType<T[P], AggregateStaffAttendance[P]>;
};
export type StaffAttendanceGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.StaffAttendanceWhereInput;
    orderBy?: Prisma.StaffAttendanceOrderByWithAggregationInput | Prisma.StaffAttendanceOrderByWithAggregationInput[];
    by: Prisma.StaffAttendanceScalarFieldEnum[] | Prisma.StaffAttendanceScalarFieldEnum;
    having?: Prisma.StaffAttendanceScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: StaffAttendanceCountAggregateInputType | true;
    _avg?: StaffAttendanceAvgAggregateInputType;
    _sum?: StaffAttendanceSumAggregateInputType;
    _min?: StaffAttendanceMinAggregateInputType;
    _max?: StaffAttendanceMaxAggregateInputType;
};
export type StaffAttendanceGroupByOutputType = {
    id: string;
    staffId: string;
    workDate: Date;
    shiftCode: string;
    checkInAt: Date;
    checkOutAt: Date | null;
    workingMinutes: number | null;
    status: $Enums.AttendanceStatus;
    createdAt: Date;
    updatedAt: Date;
    _count: StaffAttendanceCountAggregateOutputType | null;
    _avg: StaffAttendanceAvgAggregateOutputType | null;
    _sum: StaffAttendanceSumAggregateOutputType | null;
    _min: StaffAttendanceMinAggregateOutputType | null;
    _max: StaffAttendanceMaxAggregateOutputType | null;
};
export type GetStaffAttendanceGroupByPayload<T extends StaffAttendanceGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<StaffAttendanceGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof StaffAttendanceGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], StaffAttendanceGroupByOutputType[P]> : Prisma.GetScalarType<T[P], StaffAttendanceGroupByOutputType[P]>;
}>>;
export type StaffAttendanceWhereInput = {
    AND?: Prisma.StaffAttendanceWhereInput | Prisma.StaffAttendanceWhereInput[];
    OR?: Prisma.StaffAttendanceWhereInput[];
    NOT?: Prisma.StaffAttendanceWhereInput | Prisma.StaffAttendanceWhereInput[];
    id?: Prisma.StringFilter<"StaffAttendance"> | string;
    staffId?: Prisma.StringFilter<"StaffAttendance"> | string;
    workDate?: Prisma.DateTimeFilter<"StaffAttendance"> | Date | string;
    shiftCode?: Prisma.StringFilter<"StaffAttendance"> | string;
    checkInAt?: Prisma.DateTimeFilter<"StaffAttendance"> | Date | string;
    checkOutAt?: Prisma.DateTimeNullableFilter<"StaffAttendance"> | Date | string | null;
    workingMinutes?: Prisma.IntNullableFilter<"StaffAttendance"> | number | null;
    status?: Prisma.EnumAttendanceStatusFilter<"StaffAttendance"> | $Enums.AttendanceStatus;
    createdAt?: Prisma.DateTimeFilter<"StaffAttendance"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"StaffAttendance"> | Date | string;
    staff?: Prisma.XOR<Prisma.UserScalarRelationFilter, Prisma.UserWhereInput>;
};
export type StaffAttendanceOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    staffId?: Prisma.SortOrder;
    workDate?: Prisma.SortOrder;
    shiftCode?: Prisma.SortOrder;
    checkInAt?: Prisma.SortOrder;
    checkOutAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    workingMinutes?: Prisma.SortOrderInput | Prisma.SortOrder;
    status?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    staff?: Prisma.UserOrderByWithRelationInput;
    _relevance?: Prisma.StaffAttendanceOrderByRelevanceInput;
};
export type StaffAttendanceWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    staffId_workDate_shiftCode?: Prisma.StaffAttendanceStaffIdWorkDateShiftCodeCompoundUniqueInput;
    AND?: Prisma.StaffAttendanceWhereInput | Prisma.StaffAttendanceWhereInput[];
    OR?: Prisma.StaffAttendanceWhereInput[];
    NOT?: Prisma.StaffAttendanceWhereInput | Prisma.StaffAttendanceWhereInput[];
    staffId?: Prisma.StringFilter<"StaffAttendance"> | string;
    workDate?: Prisma.DateTimeFilter<"StaffAttendance"> | Date | string;
    shiftCode?: Prisma.StringFilter<"StaffAttendance"> | string;
    checkInAt?: Prisma.DateTimeFilter<"StaffAttendance"> | Date | string;
    checkOutAt?: Prisma.DateTimeNullableFilter<"StaffAttendance"> | Date | string | null;
    workingMinutes?: Prisma.IntNullableFilter<"StaffAttendance"> | number | null;
    status?: Prisma.EnumAttendanceStatusFilter<"StaffAttendance"> | $Enums.AttendanceStatus;
    createdAt?: Prisma.DateTimeFilter<"StaffAttendance"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"StaffAttendance"> | Date | string;
    staff?: Prisma.XOR<Prisma.UserScalarRelationFilter, Prisma.UserWhereInput>;
}, "id" | "staffId_workDate_shiftCode">;
export type StaffAttendanceOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    staffId?: Prisma.SortOrder;
    workDate?: Prisma.SortOrder;
    shiftCode?: Prisma.SortOrder;
    checkInAt?: Prisma.SortOrder;
    checkOutAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    workingMinutes?: Prisma.SortOrderInput | Prisma.SortOrder;
    status?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    _count?: Prisma.StaffAttendanceCountOrderByAggregateInput;
    _avg?: Prisma.StaffAttendanceAvgOrderByAggregateInput;
    _max?: Prisma.StaffAttendanceMaxOrderByAggregateInput;
    _min?: Prisma.StaffAttendanceMinOrderByAggregateInput;
    _sum?: Prisma.StaffAttendanceSumOrderByAggregateInput;
};
export type StaffAttendanceScalarWhereWithAggregatesInput = {
    AND?: Prisma.StaffAttendanceScalarWhereWithAggregatesInput | Prisma.StaffAttendanceScalarWhereWithAggregatesInput[];
    OR?: Prisma.StaffAttendanceScalarWhereWithAggregatesInput[];
    NOT?: Prisma.StaffAttendanceScalarWhereWithAggregatesInput | Prisma.StaffAttendanceScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"StaffAttendance"> | string;
    staffId?: Prisma.StringWithAggregatesFilter<"StaffAttendance"> | string;
    workDate?: Prisma.DateTimeWithAggregatesFilter<"StaffAttendance"> | Date | string;
    shiftCode?: Prisma.StringWithAggregatesFilter<"StaffAttendance"> | string;
    checkInAt?: Prisma.DateTimeWithAggregatesFilter<"StaffAttendance"> | Date | string;
    checkOutAt?: Prisma.DateTimeNullableWithAggregatesFilter<"StaffAttendance"> | Date | string | null;
    workingMinutes?: Prisma.IntNullableWithAggregatesFilter<"StaffAttendance"> | number | null;
    status?: Prisma.EnumAttendanceStatusWithAggregatesFilter<"StaffAttendance"> | $Enums.AttendanceStatus;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"StaffAttendance"> | Date | string;
    updatedAt?: Prisma.DateTimeWithAggregatesFilter<"StaffAttendance"> | Date | string;
};
export type StaffAttendanceCreateInput = {
    id?: string;
    workDate: Date | string;
    shiftCode?: string;
    checkInAt: Date | string;
    checkOutAt?: Date | string | null;
    workingMinutes?: number | null;
    status?: $Enums.AttendanceStatus;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    staff: Prisma.UserCreateNestedOneWithoutAttendancesInput;
};
export type StaffAttendanceUncheckedCreateInput = {
    id?: string;
    staffId: string;
    workDate: Date | string;
    shiftCode?: string;
    checkInAt: Date | string;
    checkOutAt?: Date | string | null;
    workingMinutes?: number | null;
    status?: $Enums.AttendanceStatus;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type StaffAttendanceUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    workDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    shiftCode?: Prisma.StringFieldUpdateOperationsInput | string;
    checkInAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    checkOutAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    workingMinutes?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    status?: Prisma.EnumAttendanceStatusFieldUpdateOperationsInput | $Enums.AttendanceStatus;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    staff?: Prisma.UserUpdateOneRequiredWithoutAttendancesNestedInput;
};
export type StaffAttendanceUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    staffId?: Prisma.StringFieldUpdateOperationsInput | string;
    workDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    shiftCode?: Prisma.StringFieldUpdateOperationsInput | string;
    checkInAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    checkOutAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    workingMinutes?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    status?: Prisma.EnumAttendanceStatusFieldUpdateOperationsInput | $Enums.AttendanceStatus;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type StaffAttendanceCreateManyInput = {
    id?: string;
    staffId: string;
    workDate: Date | string;
    shiftCode?: string;
    checkInAt: Date | string;
    checkOutAt?: Date | string | null;
    workingMinutes?: number | null;
    status?: $Enums.AttendanceStatus;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type StaffAttendanceUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    workDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    shiftCode?: Prisma.StringFieldUpdateOperationsInput | string;
    checkInAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    checkOutAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    workingMinutes?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    status?: Prisma.EnumAttendanceStatusFieldUpdateOperationsInput | $Enums.AttendanceStatus;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type StaffAttendanceUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    staffId?: Prisma.StringFieldUpdateOperationsInput | string;
    workDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    shiftCode?: Prisma.StringFieldUpdateOperationsInput | string;
    checkInAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    checkOutAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    workingMinutes?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    status?: Prisma.EnumAttendanceStatusFieldUpdateOperationsInput | $Enums.AttendanceStatus;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type StaffAttendanceListRelationFilter = {
    every?: Prisma.StaffAttendanceWhereInput;
    some?: Prisma.StaffAttendanceWhereInput;
    none?: Prisma.StaffAttendanceWhereInput;
};
export type StaffAttendanceOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type StaffAttendanceOrderByRelevanceInput = {
    fields: Prisma.StaffAttendanceOrderByRelevanceFieldEnum | Prisma.StaffAttendanceOrderByRelevanceFieldEnum[];
    sort: Prisma.SortOrder;
    search: string;
};
export type StaffAttendanceStaffIdWorkDateShiftCodeCompoundUniqueInput = {
    staffId: string;
    workDate: Date | string;
    shiftCode: string;
};
export type StaffAttendanceCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    staffId?: Prisma.SortOrder;
    workDate?: Prisma.SortOrder;
    shiftCode?: Prisma.SortOrder;
    checkInAt?: Prisma.SortOrder;
    checkOutAt?: Prisma.SortOrder;
    workingMinutes?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type StaffAttendanceAvgOrderByAggregateInput = {
    workingMinutes?: Prisma.SortOrder;
};
export type StaffAttendanceMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    staffId?: Prisma.SortOrder;
    workDate?: Prisma.SortOrder;
    shiftCode?: Prisma.SortOrder;
    checkInAt?: Prisma.SortOrder;
    checkOutAt?: Prisma.SortOrder;
    workingMinutes?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type StaffAttendanceMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    staffId?: Prisma.SortOrder;
    workDate?: Prisma.SortOrder;
    shiftCode?: Prisma.SortOrder;
    checkInAt?: Prisma.SortOrder;
    checkOutAt?: Prisma.SortOrder;
    workingMinutes?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type StaffAttendanceSumOrderByAggregateInput = {
    workingMinutes?: Prisma.SortOrder;
};
export type StaffAttendanceCreateNestedManyWithoutStaffInput = {
    create?: Prisma.XOR<Prisma.StaffAttendanceCreateWithoutStaffInput, Prisma.StaffAttendanceUncheckedCreateWithoutStaffInput> | Prisma.StaffAttendanceCreateWithoutStaffInput[] | Prisma.StaffAttendanceUncheckedCreateWithoutStaffInput[];
    connectOrCreate?: Prisma.StaffAttendanceCreateOrConnectWithoutStaffInput | Prisma.StaffAttendanceCreateOrConnectWithoutStaffInput[];
    createMany?: Prisma.StaffAttendanceCreateManyStaffInputEnvelope;
    connect?: Prisma.StaffAttendanceWhereUniqueInput | Prisma.StaffAttendanceWhereUniqueInput[];
};
export type StaffAttendanceUncheckedCreateNestedManyWithoutStaffInput = {
    create?: Prisma.XOR<Prisma.StaffAttendanceCreateWithoutStaffInput, Prisma.StaffAttendanceUncheckedCreateWithoutStaffInput> | Prisma.StaffAttendanceCreateWithoutStaffInput[] | Prisma.StaffAttendanceUncheckedCreateWithoutStaffInput[];
    connectOrCreate?: Prisma.StaffAttendanceCreateOrConnectWithoutStaffInput | Prisma.StaffAttendanceCreateOrConnectWithoutStaffInput[];
    createMany?: Prisma.StaffAttendanceCreateManyStaffInputEnvelope;
    connect?: Prisma.StaffAttendanceWhereUniqueInput | Prisma.StaffAttendanceWhereUniqueInput[];
};
export type StaffAttendanceUpdateManyWithoutStaffNestedInput = {
    create?: Prisma.XOR<Prisma.StaffAttendanceCreateWithoutStaffInput, Prisma.StaffAttendanceUncheckedCreateWithoutStaffInput> | Prisma.StaffAttendanceCreateWithoutStaffInput[] | Prisma.StaffAttendanceUncheckedCreateWithoutStaffInput[];
    connectOrCreate?: Prisma.StaffAttendanceCreateOrConnectWithoutStaffInput | Prisma.StaffAttendanceCreateOrConnectWithoutStaffInput[];
    upsert?: Prisma.StaffAttendanceUpsertWithWhereUniqueWithoutStaffInput | Prisma.StaffAttendanceUpsertWithWhereUniqueWithoutStaffInput[];
    createMany?: Prisma.StaffAttendanceCreateManyStaffInputEnvelope;
    set?: Prisma.StaffAttendanceWhereUniqueInput | Prisma.StaffAttendanceWhereUniqueInput[];
    disconnect?: Prisma.StaffAttendanceWhereUniqueInput | Prisma.StaffAttendanceWhereUniqueInput[];
    delete?: Prisma.StaffAttendanceWhereUniqueInput | Prisma.StaffAttendanceWhereUniqueInput[];
    connect?: Prisma.StaffAttendanceWhereUniqueInput | Prisma.StaffAttendanceWhereUniqueInput[];
    update?: Prisma.StaffAttendanceUpdateWithWhereUniqueWithoutStaffInput | Prisma.StaffAttendanceUpdateWithWhereUniqueWithoutStaffInput[];
    updateMany?: Prisma.StaffAttendanceUpdateManyWithWhereWithoutStaffInput | Prisma.StaffAttendanceUpdateManyWithWhereWithoutStaffInput[];
    deleteMany?: Prisma.StaffAttendanceScalarWhereInput | Prisma.StaffAttendanceScalarWhereInput[];
};
export type StaffAttendanceUncheckedUpdateManyWithoutStaffNestedInput = {
    create?: Prisma.XOR<Prisma.StaffAttendanceCreateWithoutStaffInput, Prisma.StaffAttendanceUncheckedCreateWithoutStaffInput> | Prisma.StaffAttendanceCreateWithoutStaffInput[] | Prisma.StaffAttendanceUncheckedCreateWithoutStaffInput[];
    connectOrCreate?: Prisma.StaffAttendanceCreateOrConnectWithoutStaffInput | Prisma.StaffAttendanceCreateOrConnectWithoutStaffInput[];
    upsert?: Prisma.StaffAttendanceUpsertWithWhereUniqueWithoutStaffInput | Prisma.StaffAttendanceUpsertWithWhereUniqueWithoutStaffInput[];
    createMany?: Prisma.StaffAttendanceCreateManyStaffInputEnvelope;
    set?: Prisma.StaffAttendanceWhereUniqueInput | Prisma.StaffAttendanceWhereUniqueInput[];
    disconnect?: Prisma.StaffAttendanceWhereUniqueInput | Prisma.StaffAttendanceWhereUniqueInput[];
    delete?: Prisma.StaffAttendanceWhereUniqueInput | Prisma.StaffAttendanceWhereUniqueInput[];
    connect?: Prisma.StaffAttendanceWhereUniqueInput | Prisma.StaffAttendanceWhereUniqueInput[];
    update?: Prisma.StaffAttendanceUpdateWithWhereUniqueWithoutStaffInput | Prisma.StaffAttendanceUpdateWithWhereUniqueWithoutStaffInput[];
    updateMany?: Prisma.StaffAttendanceUpdateManyWithWhereWithoutStaffInput | Prisma.StaffAttendanceUpdateManyWithWhereWithoutStaffInput[];
    deleteMany?: Prisma.StaffAttendanceScalarWhereInput | Prisma.StaffAttendanceScalarWhereInput[];
};
export type EnumAttendanceStatusFieldUpdateOperationsInput = {
    set?: $Enums.AttendanceStatus;
};
export type StaffAttendanceCreateWithoutStaffInput = {
    id?: string;
    workDate: Date | string;
    shiftCode?: string;
    checkInAt: Date | string;
    checkOutAt?: Date | string | null;
    workingMinutes?: number | null;
    status?: $Enums.AttendanceStatus;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type StaffAttendanceUncheckedCreateWithoutStaffInput = {
    id?: string;
    workDate: Date | string;
    shiftCode?: string;
    checkInAt: Date | string;
    checkOutAt?: Date | string | null;
    workingMinutes?: number | null;
    status?: $Enums.AttendanceStatus;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type StaffAttendanceCreateOrConnectWithoutStaffInput = {
    where: Prisma.StaffAttendanceWhereUniqueInput;
    create: Prisma.XOR<Prisma.StaffAttendanceCreateWithoutStaffInput, Prisma.StaffAttendanceUncheckedCreateWithoutStaffInput>;
};
export type StaffAttendanceCreateManyStaffInputEnvelope = {
    data: Prisma.StaffAttendanceCreateManyStaffInput | Prisma.StaffAttendanceCreateManyStaffInput[];
    skipDuplicates?: boolean;
};
export type StaffAttendanceUpsertWithWhereUniqueWithoutStaffInput = {
    where: Prisma.StaffAttendanceWhereUniqueInput;
    update: Prisma.XOR<Prisma.StaffAttendanceUpdateWithoutStaffInput, Prisma.StaffAttendanceUncheckedUpdateWithoutStaffInput>;
    create: Prisma.XOR<Prisma.StaffAttendanceCreateWithoutStaffInput, Prisma.StaffAttendanceUncheckedCreateWithoutStaffInput>;
};
export type StaffAttendanceUpdateWithWhereUniqueWithoutStaffInput = {
    where: Prisma.StaffAttendanceWhereUniqueInput;
    data: Prisma.XOR<Prisma.StaffAttendanceUpdateWithoutStaffInput, Prisma.StaffAttendanceUncheckedUpdateWithoutStaffInput>;
};
export type StaffAttendanceUpdateManyWithWhereWithoutStaffInput = {
    where: Prisma.StaffAttendanceScalarWhereInput;
    data: Prisma.XOR<Prisma.StaffAttendanceUpdateManyMutationInput, Prisma.StaffAttendanceUncheckedUpdateManyWithoutStaffInput>;
};
export type StaffAttendanceScalarWhereInput = {
    AND?: Prisma.StaffAttendanceScalarWhereInput | Prisma.StaffAttendanceScalarWhereInput[];
    OR?: Prisma.StaffAttendanceScalarWhereInput[];
    NOT?: Prisma.StaffAttendanceScalarWhereInput | Prisma.StaffAttendanceScalarWhereInput[];
    id?: Prisma.StringFilter<"StaffAttendance"> | string;
    staffId?: Prisma.StringFilter<"StaffAttendance"> | string;
    workDate?: Prisma.DateTimeFilter<"StaffAttendance"> | Date | string;
    shiftCode?: Prisma.StringFilter<"StaffAttendance"> | string;
    checkInAt?: Prisma.DateTimeFilter<"StaffAttendance"> | Date | string;
    checkOutAt?: Prisma.DateTimeNullableFilter<"StaffAttendance"> | Date | string | null;
    workingMinutes?: Prisma.IntNullableFilter<"StaffAttendance"> | number | null;
    status?: Prisma.EnumAttendanceStatusFilter<"StaffAttendance"> | $Enums.AttendanceStatus;
    createdAt?: Prisma.DateTimeFilter<"StaffAttendance"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"StaffAttendance"> | Date | string;
};
export type StaffAttendanceCreateManyStaffInput = {
    id?: string;
    workDate: Date | string;
    shiftCode?: string;
    checkInAt: Date | string;
    checkOutAt?: Date | string | null;
    workingMinutes?: number | null;
    status?: $Enums.AttendanceStatus;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type StaffAttendanceUpdateWithoutStaffInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    workDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    shiftCode?: Prisma.StringFieldUpdateOperationsInput | string;
    checkInAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    checkOutAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    workingMinutes?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    status?: Prisma.EnumAttendanceStatusFieldUpdateOperationsInput | $Enums.AttendanceStatus;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type StaffAttendanceUncheckedUpdateWithoutStaffInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    workDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    shiftCode?: Prisma.StringFieldUpdateOperationsInput | string;
    checkInAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    checkOutAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    workingMinutes?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    status?: Prisma.EnumAttendanceStatusFieldUpdateOperationsInput | $Enums.AttendanceStatus;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type StaffAttendanceUncheckedUpdateManyWithoutStaffInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    workDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    shiftCode?: Prisma.StringFieldUpdateOperationsInput | string;
    checkInAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    checkOutAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    workingMinutes?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    status?: Prisma.EnumAttendanceStatusFieldUpdateOperationsInput | $Enums.AttendanceStatus;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type StaffAttendanceSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    staffId?: boolean;
    workDate?: boolean;
    shiftCode?: boolean;
    checkInAt?: boolean;
    checkOutAt?: boolean;
    workingMinutes?: boolean;
    status?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    staff?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["staffAttendance"]>;
export type StaffAttendanceSelectScalar = {
    id?: boolean;
    staffId?: boolean;
    workDate?: boolean;
    shiftCode?: boolean;
    checkInAt?: boolean;
    checkOutAt?: boolean;
    workingMinutes?: boolean;
    status?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
};
export type StaffAttendanceOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "staffId" | "workDate" | "shiftCode" | "checkInAt" | "checkOutAt" | "workingMinutes" | "status" | "createdAt" | "updatedAt", ExtArgs["result"]["staffAttendance"]>;
export type StaffAttendanceInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    staff?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
};
export type $StaffAttendancePayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "StaffAttendance";
    objects: {
        staff: Prisma.$UserPayload<ExtArgs>;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        staffId: string;
        workDate: Date;
        shiftCode: string;
        checkInAt: Date;
        checkOutAt: Date | null;
        workingMinutes: number | null;
        status: $Enums.AttendanceStatus;
        createdAt: Date;
        updatedAt: Date;
    }, ExtArgs["result"]["staffAttendance"]>;
    composites: {};
};
export type StaffAttendanceGetPayload<S extends boolean | null | undefined | StaffAttendanceDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$StaffAttendancePayload, S>;
export type StaffAttendanceCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<StaffAttendanceFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: StaffAttendanceCountAggregateInputType | true;
};
export interface StaffAttendanceDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['StaffAttendance'];
        meta: {
            name: 'StaffAttendance';
        };
    };
    findUnique<T extends StaffAttendanceFindUniqueArgs>(args: Prisma.SelectSubset<T, StaffAttendanceFindUniqueArgs<ExtArgs>>): Prisma.Prisma__StaffAttendanceClient<runtime.Types.Result.GetResult<Prisma.$StaffAttendancePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends StaffAttendanceFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, StaffAttendanceFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__StaffAttendanceClient<runtime.Types.Result.GetResult<Prisma.$StaffAttendancePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends StaffAttendanceFindFirstArgs>(args?: Prisma.SelectSubset<T, StaffAttendanceFindFirstArgs<ExtArgs>>): Prisma.Prisma__StaffAttendanceClient<runtime.Types.Result.GetResult<Prisma.$StaffAttendancePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends StaffAttendanceFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, StaffAttendanceFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__StaffAttendanceClient<runtime.Types.Result.GetResult<Prisma.$StaffAttendancePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends StaffAttendanceFindManyArgs>(args?: Prisma.SelectSubset<T, StaffAttendanceFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$StaffAttendancePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends StaffAttendanceCreateArgs>(args: Prisma.SelectSubset<T, StaffAttendanceCreateArgs<ExtArgs>>): Prisma.Prisma__StaffAttendanceClient<runtime.Types.Result.GetResult<Prisma.$StaffAttendancePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends StaffAttendanceCreateManyArgs>(args?: Prisma.SelectSubset<T, StaffAttendanceCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    delete<T extends StaffAttendanceDeleteArgs>(args: Prisma.SelectSubset<T, StaffAttendanceDeleteArgs<ExtArgs>>): Prisma.Prisma__StaffAttendanceClient<runtime.Types.Result.GetResult<Prisma.$StaffAttendancePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends StaffAttendanceUpdateArgs>(args: Prisma.SelectSubset<T, StaffAttendanceUpdateArgs<ExtArgs>>): Prisma.Prisma__StaffAttendanceClient<runtime.Types.Result.GetResult<Prisma.$StaffAttendancePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends StaffAttendanceDeleteManyArgs>(args?: Prisma.SelectSubset<T, StaffAttendanceDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends StaffAttendanceUpdateManyArgs>(args: Prisma.SelectSubset<T, StaffAttendanceUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    upsert<T extends StaffAttendanceUpsertArgs>(args: Prisma.SelectSubset<T, StaffAttendanceUpsertArgs<ExtArgs>>): Prisma.Prisma__StaffAttendanceClient<runtime.Types.Result.GetResult<Prisma.$StaffAttendancePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends StaffAttendanceCountArgs>(args?: Prisma.Subset<T, StaffAttendanceCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], StaffAttendanceCountAggregateOutputType> : number>;
    aggregate<T extends StaffAttendanceAggregateArgs>(args: Prisma.Subset<T, StaffAttendanceAggregateArgs>): Prisma.PrismaPromise<GetStaffAttendanceAggregateType<T>>;
    groupBy<T extends StaffAttendanceGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: StaffAttendanceGroupByArgs['orderBy'];
    } : {
        orderBy?: StaffAttendanceGroupByArgs['orderBy'];
    }, OrderFields extends Prisma.ExcludeUnderscoreKeys<Prisma.Keys<Prisma.MaybeTupleToUnion<T['orderBy']>>>, ByFields extends Prisma.MaybeTupleToUnion<T['by']>, ByValid extends Prisma.Has<ByFields, OrderFields>, HavingFields extends Prisma.GetHavingFields<T['having']>, HavingValid extends Prisma.Has<ByFields, HavingFields>, ByEmpty extends T['by'] extends never[] ? Prisma.True : Prisma.False, InputErrors extends ByEmpty extends Prisma.True ? `Error: "by" must not be empty.` : HavingValid extends Prisma.False ? {
        [P in HavingFields]: P extends ByFields ? never : P extends string ? `Error: Field "${P}" used in "having" needs to be provided in "by".` : [
            Error,
            'Field ',
            P,
            ` in "having" needs to be provided in "by"`
        ];
    }[HavingFields] : 'take' extends Prisma.Keys<T> ? 'orderBy' extends Prisma.Keys<T> ? ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields] : 'Error: If you provide "take", you also need to provide "orderBy"' : 'skip' extends Prisma.Keys<T> ? 'orderBy' extends Prisma.Keys<T> ? ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields] : 'Error: If you provide "skip", you also need to provide "orderBy"' : ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, StaffAttendanceGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetStaffAttendanceGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: StaffAttendanceFieldRefs;
}
export interface Prisma__StaffAttendanceClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    staff<T extends Prisma.UserDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.UserDefaultArgs<ExtArgs>>): Prisma.Prisma__UserClient<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface StaffAttendanceFieldRefs {
    readonly id: Prisma.FieldRef<"StaffAttendance", 'String'>;
    readonly staffId: Prisma.FieldRef<"StaffAttendance", 'String'>;
    readonly workDate: Prisma.FieldRef<"StaffAttendance", 'DateTime'>;
    readonly shiftCode: Prisma.FieldRef<"StaffAttendance", 'String'>;
    readonly checkInAt: Prisma.FieldRef<"StaffAttendance", 'DateTime'>;
    readonly checkOutAt: Prisma.FieldRef<"StaffAttendance", 'DateTime'>;
    readonly workingMinutes: Prisma.FieldRef<"StaffAttendance", 'Int'>;
    readonly status: Prisma.FieldRef<"StaffAttendance", 'AttendanceStatus'>;
    readonly createdAt: Prisma.FieldRef<"StaffAttendance", 'DateTime'>;
    readonly updatedAt: Prisma.FieldRef<"StaffAttendance", 'DateTime'>;
}
export type StaffAttendanceFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.StaffAttendanceSelect<ExtArgs> | null;
    omit?: Prisma.StaffAttendanceOmit<ExtArgs> | null;
    include?: Prisma.StaffAttendanceInclude<ExtArgs> | null;
    where: Prisma.StaffAttendanceWhereUniqueInput;
};
export type StaffAttendanceFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.StaffAttendanceSelect<ExtArgs> | null;
    omit?: Prisma.StaffAttendanceOmit<ExtArgs> | null;
    include?: Prisma.StaffAttendanceInclude<ExtArgs> | null;
    where: Prisma.StaffAttendanceWhereUniqueInput;
};
export type StaffAttendanceFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.StaffAttendanceSelect<ExtArgs> | null;
    omit?: Prisma.StaffAttendanceOmit<ExtArgs> | null;
    include?: Prisma.StaffAttendanceInclude<ExtArgs> | null;
    where?: Prisma.StaffAttendanceWhereInput;
    orderBy?: Prisma.StaffAttendanceOrderByWithRelationInput | Prisma.StaffAttendanceOrderByWithRelationInput[];
    cursor?: Prisma.StaffAttendanceWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.StaffAttendanceScalarFieldEnum | Prisma.StaffAttendanceScalarFieldEnum[];
};
export type StaffAttendanceFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.StaffAttendanceSelect<ExtArgs> | null;
    omit?: Prisma.StaffAttendanceOmit<ExtArgs> | null;
    include?: Prisma.StaffAttendanceInclude<ExtArgs> | null;
    where?: Prisma.StaffAttendanceWhereInput;
    orderBy?: Prisma.StaffAttendanceOrderByWithRelationInput | Prisma.StaffAttendanceOrderByWithRelationInput[];
    cursor?: Prisma.StaffAttendanceWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.StaffAttendanceScalarFieldEnum | Prisma.StaffAttendanceScalarFieldEnum[];
};
export type StaffAttendanceFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.StaffAttendanceSelect<ExtArgs> | null;
    omit?: Prisma.StaffAttendanceOmit<ExtArgs> | null;
    include?: Prisma.StaffAttendanceInclude<ExtArgs> | null;
    where?: Prisma.StaffAttendanceWhereInput;
    orderBy?: Prisma.StaffAttendanceOrderByWithRelationInput | Prisma.StaffAttendanceOrderByWithRelationInput[];
    cursor?: Prisma.StaffAttendanceWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.StaffAttendanceScalarFieldEnum | Prisma.StaffAttendanceScalarFieldEnum[];
};
export type StaffAttendanceCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.StaffAttendanceSelect<ExtArgs> | null;
    omit?: Prisma.StaffAttendanceOmit<ExtArgs> | null;
    include?: Prisma.StaffAttendanceInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.StaffAttendanceCreateInput, Prisma.StaffAttendanceUncheckedCreateInput>;
};
export type StaffAttendanceCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.StaffAttendanceCreateManyInput | Prisma.StaffAttendanceCreateManyInput[];
    skipDuplicates?: boolean;
};
export type StaffAttendanceUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.StaffAttendanceSelect<ExtArgs> | null;
    omit?: Prisma.StaffAttendanceOmit<ExtArgs> | null;
    include?: Prisma.StaffAttendanceInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.StaffAttendanceUpdateInput, Prisma.StaffAttendanceUncheckedUpdateInput>;
    where: Prisma.StaffAttendanceWhereUniqueInput;
};
export type StaffAttendanceUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.StaffAttendanceUpdateManyMutationInput, Prisma.StaffAttendanceUncheckedUpdateManyInput>;
    where?: Prisma.StaffAttendanceWhereInput;
    limit?: number;
};
export type StaffAttendanceUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.StaffAttendanceSelect<ExtArgs> | null;
    omit?: Prisma.StaffAttendanceOmit<ExtArgs> | null;
    include?: Prisma.StaffAttendanceInclude<ExtArgs> | null;
    where: Prisma.StaffAttendanceWhereUniqueInput;
    create: Prisma.XOR<Prisma.StaffAttendanceCreateInput, Prisma.StaffAttendanceUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.StaffAttendanceUpdateInput, Prisma.StaffAttendanceUncheckedUpdateInput>;
};
export type StaffAttendanceDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.StaffAttendanceSelect<ExtArgs> | null;
    omit?: Prisma.StaffAttendanceOmit<ExtArgs> | null;
    include?: Prisma.StaffAttendanceInclude<ExtArgs> | null;
    where: Prisma.StaffAttendanceWhereUniqueInput;
};
export type StaffAttendanceDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.StaffAttendanceWhereInput;
    limit?: number;
};
export type StaffAttendanceDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.StaffAttendanceSelect<ExtArgs> | null;
    omit?: Prisma.StaffAttendanceOmit<ExtArgs> | null;
    include?: Prisma.StaffAttendanceInclude<ExtArgs> | null;
};
