import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type CustomerAddressModel = runtime.Types.Result.DefaultSelection<Prisma.$CustomerAddressPayload>;
export type AggregateCustomerAddress = {
    _count: CustomerAddressCountAggregateOutputType | null;
    _min: CustomerAddressMinAggregateOutputType | null;
    _max: CustomerAddressMaxAggregateOutputType | null;
};
export type CustomerAddressMinAggregateOutputType = {
    id: string | null;
    customerId: string | null;
    receiverName: string | null;
    phone: string | null;
    addressLine: string | null;
    note: string | null;
    isDefault: boolean | null;
    deliveryZoneId: string | null;
    createdAt: Date | null;
    updatedAt: Date | null;
    deletedAt: Date | null;
};
export type CustomerAddressMaxAggregateOutputType = {
    id: string | null;
    customerId: string | null;
    receiverName: string | null;
    phone: string | null;
    addressLine: string | null;
    note: string | null;
    isDefault: boolean | null;
    deliveryZoneId: string | null;
    createdAt: Date | null;
    updatedAt: Date | null;
    deletedAt: Date | null;
};
export type CustomerAddressCountAggregateOutputType = {
    id: number;
    customerId: number;
    receiverName: number;
    phone: number;
    addressLine: number;
    note: number;
    isDefault: number;
    deliveryZoneId: number;
    createdAt: number;
    updatedAt: number;
    deletedAt: number;
    _all: number;
};
export type CustomerAddressMinAggregateInputType = {
    id?: true;
    customerId?: true;
    receiverName?: true;
    phone?: true;
    addressLine?: true;
    note?: true;
    isDefault?: true;
    deliveryZoneId?: true;
    createdAt?: true;
    updatedAt?: true;
    deletedAt?: true;
};
export type CustomerAddressMaxAggregateInputType = {
    id?: true;
    customerId?: true;
    receiverName?: true;
    phone?: true;
    addressLine?: true;
    note?: true;
    isDefault?: true;
    deliveryZoneId?: true;
    createdAt?: true;
    updatedAt?: true;
    deletedAt?: true;
};
export type CustomerAddressCountAggregateInputType = {
    id?: true;
    customerId?: true;
    receiverName?: true;
    phone?: true;
    addressLine?: true;
    note?: true;
    isDefault?: true;
    deliveryZoneId?: true;
    createdAt?: true;
    updatedAt?: true;
    deletedAt?: true;
    _all?: true;
};
export type CustomerAddressAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.CustomerAddressWhereInput;
    orderBy?: Prisma.CustomerAddressOrderByWithRelationInput | Prisma.CustomerAddressOrderByWithRelationInput[];
    cursor?: Prisma.CustomerAddressWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | CustomerAddressCountAggregateInputType;
    _min?: CustomerAddressMinAggregateInputType;
    _max?: CustomerAddressMaxAggregateInputType;
};
export type GetCustomerAddressAggregateType<T extends CustomerAddressAggregateArgs> = {
    [P in keyof T & keyof AggregateCustomerAddress]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateCustomerAddress[P]> : Prisma.GetScalarType<T[P], AggregateCustomerAddress[P]>;
};
export type CustomerAddressGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.CustomerAddressWhereInput;
    orderBy?: Prisma.CustomerAddressOrderByWithAggregationInput | Prisma.CustomerAddressOrderByWithAggregationInput[];
    by: Prisma.CustomerAddressScalarFieldEnum[] | Prisma.CustomerAddressScalarFieldEnum;
    having?: Prisma.CustomerAddressScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: CustomerAddressCountAggregateInputType | true;
    _min?: CustomerAddressMinAggregateInputType;
    _max?: CustomerAddressMaxAggregateInputType;
};
export type CustomerAddressGroupByOutputType = {
    id: string;
    customerId: string;
    receiverName: string;
    phone: string;
    addressLine: string;
    note: string | null;
    isDefault: boolean;
    deliveryZoneId: string;
    createdAt: Date;
    updatedAt: Date;
    deletedAt: Date | null;
    _count: CustomerAddressCountAggregateOutputType | null;
    _min: CustomerAddressMinAggregateOutputType | null;
    _max: CustomerAddressMaxAggregateOutputType | null;
};
export type GetCustomerAddressGroupByPayload<T extends CustomerAddressGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<CustomerAddressGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof CustomerAddressGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], CustomerAddressGroupByOutputType[P]> : Prisma.GetScalarType<T[P], CustomerAddressGroupByOutputType[P]>;
}>>;
export type CustomerAddressWhereInput = {
    AND?: Prisma.CustomerAddressWhereInput | Prisma.CustomerAddressWhereInput[];
    OR?: Prisma.CustomerAddressWhereInput[];
    NOT?: Prisma.CustomerAddressWhereInput | Prisma.CustomerAddressWhereInput[];
    id?: Prisma.StringFilter<"CustomerAddress"> | string;
    customerId?: Prisma.StringFilter<"CustomerAddress"> | string;
    receiverName?: Prisma.StringFilter<"CustomerAddress"> | string;
    phone?: Prisma.StringFilter<"CustomerAddress"> | string;
    addressLine?: Prisma.StringFilter<"CustomerAddress"> | string;
    note?: Prisma.StringNullableFilter<"CustomerAddress"> | string | null;
    isDefault?: Prisma.BoolFilter<"CustomerAddress"> | boolean;
    deliveryZoneId?: Prisma.StringFilter<"CustomerAddress"> | string;
    createdAt?: Prisma.DateTimeFilter<"CustomerAddress"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"CustomerAddress"> | Date | string;
    deletedAt?: Prisma.DateTimeNullableFilter<"CustomerAddress"> | Date | string | null;
    customer?: Prisma.XOR<Prisma.UserScalarRelationFilter, Prisma.UserWhereInput>;
    deliveryZone?: Prisma.XOR<Prisma.DeliveryZoneScalarRelationFilter, Prisma.DeliveryZoneWhereInput>;
    orders?: Prisma.OrderListRelationFilter;
};
export type CustomerAddressOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    customerId?: Prisma.SortOrder;
    receiverName?: Prisma.SortOrder;
    phone?: Prisma.SortOrder;
    addressLine?: Prisma.SortOrder;
    note?: Prisma.SortOrderInput | Prisma.SortOrder;
    isDefault?: Prisma.SortOrder;
    deliveryZoneId?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    deletedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    customer?: Prisma.UserOrderByWithRelationInput;
    deliveryZone?: Prisma.DeliveryZoneOrderByWithRelationInput;
    orders?: Prisma.OrderOrderByRelationAggregateInput;
    _relevance?: Prisma.CustomerAddressOrderByRelevanceInput;
};
export type CustomerAddressWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    AND?: Prisma.CustomerAddressWhereInput | Prisma.CustomerAddressWhereInput[];
    OR?: Prisma.CustomerAddressWhereInput[];
    NOT?: Prisma.CustomerAddressWhereInput | Prisma.CustomerAddressWhereInput[];
    customerId?: Prisma.StringFilter<"CustomerAddress"> | string;
    receiverName?: Prisma.StringFilter<"CustomerAddress"> | string;
    phone?: Prisma.StringFilter<"CustomerAddress"> | string;
    addressLine?: Prisma.StringFilter<"CustomerAddress"> | string;
    note?: Prisma.StringNullableFilter<"CustomerAddress"> | string | null;
    isDefault?: Prisma.BoolFilter<"CustomerAddress"> | boolean;
    deliveryZoneId?: Prisma.StringFilter<"CustomerAddress"> | string;
    createdAt?: Prisma.DateTimeFilter<"CustomerAddress"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"CustomerAddress"> | Date | string;
    deletedAt?: Prisma.DateTimeNullableFilter<"CustomerAddress"> | Date | string | null;
    customer?: Prisma.XOR<Prisma.UserScalarRelationFilter, Prisma.UserWhereInput>;
    deliveryZone?: Prisma.XOR<Prisma.DeliveryZoneScalarRelationFilter, Prisma.DeliveryZoneWhereInput>;
    orders?: Prisma.OrderListRelationFilter;
}, "id">;
export type CustomerAddressOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    customerId?: Prisma.SortOrder;
    receiverName?: Prisma.SortOrder;
    phone?: Prisma.SortOrder;
    addressLine?: Prisma.SortOrder;
    note?: Prisma.SortOrderInput | Prisma.SortOrder;
    isDefault?: Prisma.SortOrder;
    deliveryZoneId?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    deletedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    _count?: Prisma.CustomerAddressCountOrderByAggregateInput;
    _max?: Prisma.CustomerAddressMaxOrderByAggregateInput;
    _min?: Prisma.CustomerAddressMinOrderByAggregateInput;
};
export type CustomerAddressScalarWhereWithAggregatesInput = {
    AND?: Prisma.CustomerAddressScalarWhereWithAggregatesInput | Prisma.CustomerAddressScalarWhereWithAggregatesInput[];
    OR?: Prisma.CustomerAddressScalarWhereWithAggregatesInput[];
    NOT?: Prisma.CustomerAddressScalarWhereWithAggregatesInput | Prisma.CustomerAddressScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"CustomerAddress"> | string;
    customerId?: Prisma.StringWithAggregatesFilter<"CustomerAddress"> | string;
    receiverName?: Prisma.StringWithAggregatesFilter<"CustomerAddress"> | string;
    phone?: Prisma.StringWithAggregatesFilter<"CustomerAddress"> | string;
    addressLine?: Prisma.StringWithAggregatesFilter<"CustomerAddress"> | string;
    note?: Prisma.StringNullableWithAggregatesFilter<"CustomerAddress"> | string | null;
    isDefault?: Prisma.BoolWithAggregatesFilter<"CustomerAddress"> | boolean;
    deliveryZoneId?: Prisma.StringWithAggregatesFilter<"CustomerAddress"> | string;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"CustomerAddress"> | Date | string;
    updatedAt?: Prisma.DateTimeWithAggregatesFilter<"CustomerAddress"> | Date | string;
    deletedAt?: Prisma.DateTimeNullableWithAggregatesFilter<"CustomerAddress"> | Date | string | null;
};
export type CustomerAddressCreateInput = {
    id?: string;
    receiverName: string;
    phone: string;
    addressLine: string;
    note?: string | null;
    isDefault?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    customer: Prisma.UserCreateNestedOneWithoutAddressesInput;
    deliveryZone: Prisma.DeliveryZoneCreateNestedOneWithoutAddressesInput;
    orders?: Prisma.OrderCreateNestedManyWithoutDeliveryAddressInput;
};
export type CustomerAddressUncheckedCreateInput = {
    id?: string;
    customerId: string;
    receiverName: string;
    phone: string;
    addressLine: string;
    note?: string | null;
    isDefault?: boolean;
    deliveryZoneId: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    orders?: Prisma.OrderUncheckedCreateNestedManyWithoutDeliveryAddressInput;
};
export type CustomerAddressUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    receiverName?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.StringFieldUpdateOperationsInput | string;
    addressLine?: Prisma.StringFieldUpdateOperationsInput | string;
    note?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isDefault?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    customer?: Prisma.UserUpdateOneRequiredWithoutAddressesNestedInput;
    deliveryZone?: Prisma.DeliveryZoneUpdateOneRequiredWithoutAddressesNestedInput;
    orders?: Prisma.OrderUpdateManyWithoutDeliveryAddressNestedInput;
};
export type CustomerAddressUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    customerId?: Prisma.StringFieldUpdateOperationsInput | string;
    receiverName?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.StringFieldUpdateOperationsInput | string;
    addressLine?: Prisma.StringFieldUpdateOperationsInput | string;
    note?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isDefault?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    deliveryZoneId?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    orders?: Prisma.OrderUncheckedUpdateManyWithoutDeliveryAddressNestedInput;
};
export type CustomerAddressCreateManyInput = {
    id?: string;
    customerId: string;
    receiverName: string;
    phone: string;
    addressLine: string;
    note?: string | null;
    isDefault?: boolean;
    deliveryZoneId: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
};
export type CustomerAddressUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    receiverName?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.StringFieldUpdateOperationsInput | string;
    addressLine?: Prisma.StringFieldUpdateOperationsInput | string;
    note?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isDefault?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type CustomerAddressUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    customerId?: Prisma.StringFieldUpdateOperationsInput | string;
    receiverName?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.StringFieldUpdateOperationsInput | string;
    addressLine?: Prisma.StringFieldUpdateOperationsInput | string;
    note?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isDefault?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    deliveryZoneId?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type CustomerAddressListRelationFilter = {
    every?: Prisma.CustomerAddressWhereInput;
    some?: Prisma.CustomerAddressWhereInput;
    none?: Prisma.CustomerAddressWhereInput;
};
export type CustomerAddressOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type CustomerAddressOrderByRelevanceInput = {
    fields: Prisma.CustomerAddressOrderByRelevanceFieldEnum | Prisma.CustomerAddressOrderByRelevanceFieldEnum[];
    sort: Prisma.SortOrder;
    search: string;
};
export type CustomerAddressCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    customerId?: Prisma.SortOrder;
    receiverName?: Prisma.SortOrder;
    phone?: Prisma.SortOrder;
    addressLine?: Prisma.SortOrder;
    note?: Prisma.SortOrder;
    isDefault?: Prisma.SortOrder;
    deliveryZoneId?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    deletedAt?: Prisma.SortOrder;
};
export type CustomerAddressMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    customerId?: Prisma.SortOrder;
    receiverName?: Prisma.SortOrder;
    phone?: Prisma.SortOrder;
    addressLine?: Prisma.SortOrder;
    note?: Prisma.SortOrder;
    isDefault?: Prisma.SortOrder;
    deliveryZoneId?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    deletedAt?: Prisma.SortOrder;
};
export type CustomerAddressMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    customerId?: Prisma.SortOrder;
    receiverName?: Prisma.SortOrder;
    phone?: Prisma.SortOrder;
    addressLine?: Prisma.SortOrder;
    note?: Prisma.SortOrder;
    isDefault?: Prisma.SortOrder;
    deliveryZoneId?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    deletedAt?: Prisma.SortOrder;
};
export type CustomerAddressNullableScalarRelationFilter = {
    is?: Prisma.CustomerAddressWhereInput | null;
    isNot?: Prisma.CustomerAddressWhereInput | null;
};
export type CustomerAddressCreateNestedManyWithoutCustomerInput = {
    create?: Prisma.XOR<Prisma.CustomerAddressCreateWithoutCustomerInput, Prisma.CustomerAddressUncheckedCreateWithoutCustomerInput> | Prisma.CustomerAddressCreateWithoutCustomerInput[] | Prisma.CustomerAddressUncheckedCreateWithoutCustomerInput[];
    connectOrCreate?: Prisma.CustomerAddressCreateOrConnectWithoutCustomerInput | Prisma.CustomerAddressCreateOrConnectWithoutCustomerInput[];
    createMany?: Prisma.CustomerAddressCreateManyCustomerInputEnvelope;
    connect?: Prisma.CustomerAddressWhereUniqueInput | Prisma.CustomerAddressWhereUniqueInput[];
};
export type CustomerAddressUncheckedCreateNestedManyWithoutCustomerInput = {
    create?: Prisma.XOR<Prisma.CustomerAddressCreateWithoutCustomerInput, Prisma.CustomerAddressUncheckedCreateWithoutCustomerInput> | Prisma.CustomerAddressCreateWithoutCustomerInput[] | Prisma.CustomerAddressUncheckedCreateWithoutCustomerInput[];
    connectOrCreate?: Prisma.CustomerAddressCreateOrConnectWithoutCustomerInput | Prisma.CustomerAddressCreateOrConnectWithoutCustomerInput[];
    createMany?: Prisma.CustomerAddressCreateManyCustomerInputEnvelope;
    connect?: Prisma.CustomerAddressWhereUniqueInput | Prisma.CustomerAddressWhereUniqueInput[];
};
export type CustomerAddressUpdateManyWithoutCustomerNestedInput = {
    create?: Prisma.XOR<Prisma.CustomerAddressCreateWithoutCustomerInput, Prisma.CustomerAddressUncheckedCreateWithoutCustomerInput> | Prisma.CustomerAddressCreateWithoutCustomerInput[] | Prisma.CustomerAddressUncheckedCreateWithoutCustomerInput[];
    connectOrCreate?: Prisma.CustomerAddressCreateOrConnectWithoutCustomerInput | Prisma.CustomerAddressCreateOrConnectWithoutCustomerInput[];
    upsert?: Prisma.CustomerAddressUpsertWithWhereUniqueWithoutCustomerInput | Prisma.CustomerAddressUpsertWithWhereUniqueWithoutCustomerInput[];
    createMany?: Prisma.CustomerAddressCreateManyCustomerInputEnvelope;
    set?: Prisma.CustomerAddressWhereUniqueInput | Prisma.CustomerAddressWhereUniqueInput[];
    disconnect?: Prisma.CustomerAddressWhereUniqueInput | Prisma.CustomerAddressWhereUniqueInput[];
    delete?: Prisma.CustomerAddressWhereUniqueInput | Prisma.CustomerAddressWhereUniqueInput[];
    connect?: Prisma.CustomerAddressWhereUniqueInput | Prisma.CustomerAddressWhereUniqueInput[];
    update?: Prisma.CustomerAddressUpdateWithWhereUniqueWithoutCustomerInput | Prisma.CustomerAddressUpdateWithWhereUniqueWithoutCustomerInput[];
    updateMany?: Prisma.CustomerAddressUpdateManyWithWhereWithoutCustomerInput | Prisma.CustomerAddressUpdateManyWithWhereWithoutCustomerInput[];
    deleteMany?: Prisma.CustomerAddressScalarWhereInput | Prisma.CustomerAddressScalarWhereInput[];
};
export type CustomerAddressUncheckedUpdateManyWithoutCustomerNestedInput = {
    create?: Prisma.XOR<Prisma.CustomerAddressCreateWithoutCustomerInput, Prisma.CustomerAddressUncheckedCreateWithoutCustomerInput> | Prisma.CustomerAddressCreateWithoutCustomerInput[] | Prisma.CustomerAddressUncheckedCreateWithoutCustomerInput[];
    connectOrCreate?: Prisma.CustomerAddressCreateOrConnectWithoutCustomerInput | Prisma.CustomerAddressCreateOrConnectWithoutCustomerInput[];
    upsert?: Prisma.CustomerAddressUpsertWithWhereUniqueWithoutCustomerInput | Prisma.CustomerAddressUpsertWithWhereUniqueWithoutCustomerInput[];
    createMany?: Prisma.CustomerAddressCreateManyCustomerInputEnvelope;
    set?: Prisma.CustomerAddressWhereUniqueInput | Prisma.CustomerAddressWhereUniqueInput[];
    disconnect?: Prisma.CustomerAddressWhereUniqueInput | Prisma.CustomerAddressWhereUniqueInput[];
    delete?: Prisma.CustomerAddressWhereUniqueInput | Prisma.CustomerAddressWhereUniqueInput[];
    connect?: Prisma.CustomerAddressWhereUniqueInput | Prisma.CustomerAddressWhereUniqueInput[];
    update?: Prisma.CustomerAddressUpdateWithWhereUniqueWithoutCustomerInput | Prisma.CustomerAddressUpdateWithWhereUniqueWithoutCustomerInput[];
    updateMany?: Prisma.CustomerAddressUpdateManyWithWhereWithoutCustomerInput | Prisma.CustomerAddressUpdateManyWithWhereWithoutCustomerInput[];
    deleteMany?: Prisma.CustomerAddressScalarWhereInput | Prisma.CustomerAddressScalarWhereInput[];
};
export type CustomerAddressCreateNestedManyWithoutDeliveryZoneInput = {
    create?: Prisma.XOR<Prisma.CustomerAddressCreateWithoutDeliveryZoneInput, Prisma.CustomerAddressUncheckedCreateWithoutDeliveryZoneInput> | Prisma.CustomerAddressCreateWithoutDeliveryZoneInput[] | Prisma.CustomerAddressUncheckedCreateWithoutDeliveryZoneInput[];
    connectOrCreate?: Prisma.CustomerAddressCreateOrConnectWithoutDeliveryZoneInput | Prisma.CustomerAddressCreateOrConnectWithoutDeliveryZoneInput[];
    createMany?: Prisma.CustomerAddressCreateManyDeliveryZoneInputEnvelope;
    connect?: Prisma.CustomerAddressWhereUniqueInput | Prisma.CustomerAddressWhereUniqueInput[];
};
export type CustomerAddressUncheckedCreateNestedManyWithoutDeliveryZoneInput = {
    create?: Prisma.XOR<Prisma.CustomerAddressCreateWithoutDeliveryZoneInput, Prisma.CustomerAddressUncheckedCreateWithoutDeliveryZoneInput> | Prisma.CustomerAddressCreateWithoutDeliveryZoneInput[] | Prisma.CustomerAddressUncheckedCreateWithoutDeliveryZoneInput[];
    connectOrCreate?: Prisma.CustomerAddressCreateOrConnectWithoutDeliveryZoneInput | Prisma.CustomerAddressCreateOrConnectWithoutDeliveryZoneInput[];
    createMany?: Prisma.CustomerAddressCreateManyDeliveryZoneInputEnvelope;
    connect?: Prisma.CustomerAddressWhereUniqueInput | Prisma.CustomerAddressWhereUniqueInput[];
};
export type CustomerAddressUpdateManyWithoutDeliveryZoneNestedInput = {
    create?: Prisma.XOR<Prisma.CustomerAddressCreateWithoutDeliveryZoneInput, Prisma.CustomerAddressUncheckedCreateWithoutDeliveryZoneInput> | Prisma.CustomerAddressCreateWithoutDeliveryZoneInput[] | Prisma.CustomerAddressUncheckedCreateWithoutDeliveryZoneInput[];
    connectOrCreate?: Prisma.CustomerAddressCreateOrConnectWithoutDeliveryZoneInput | Prisma.CustomerAddressCreateOrConnectWithoutDeliveryZoneInput[];
    upsert?: Prisma.CustomerAddressUpsertWithWhereUniqueWithoutDeliveryZoneInput | Prisma.CustomerAddressUpsertWithWhereUniqueWithoutDeliveryZoneInput[];
    createMany?: Prisma.CustomerAddressCreateManyDeliveryZoneInputEnvelope;
    set?: Prisma.CustomerAddressWhereUniqueInput | Prisma.CustomerAddressWhereUniqueInput[];
    disconnect?: Prisma.CustomerAddressWhereUniqueInput | Prisma.CustomerAddressWhereUniqueInput[];
    delete?: Prisma.CustomerAddressWhereUniqueInput | Prisma.CustomerAddressWhereUniqueInput[];
    connect?: Prisma.CustomerAddressWhereUniqueInput | Prisma.CustomerAddressWhereUniqueInput[];
    update?: Prisma.CustomerAddressUpdateWithWhereUniqueWithoutDeliveryZoneInput | Prisma.CustomerAddressUpdateWithWhereUniqueWithoutDeliveryZoneInput[];
    updateMany?: Prisma.CustomerAddressUpdateManyWithWhereWithoutDeliveryZoneInput | Prisma.CustomerAddressUpdateManyWithWhereWithoutDeliveryZoneInput[];
    deleteMany?: Prisma.CustomerAddressScalarWhereInput | Prisma.CustomerAddressScalarWhereInput[];
};
export type CustomerAddressUncheckedUpdateManyWithoutDeliveryZoneNestedInput = {
    create?: Prisma.XOR<Prisma.CustomerAddressCreateWithoutDeliveryZoneInput, Prisma.CustomerAddressUncheckedCreateWithoutDeliveryZoneInput> | Prisma.CustomerAddressCreateWithoutDeliveryZoneInput[] | Prisma.CustomerAddressUncheckedCreateWithoutDeliveryZoneInput[];
    connectOrCreate?: Prisma.CustomerAddressCreateOrConnectWithoutDeliveryZoneInput | Prisma.CustomerAddressCreateOrConnectWithoutDeliveryZoneInput[];
    upsert?: Prisma.CustomerAddressUpsertWithWhereUniqueWithoutDeliveryZoneInput | Prisma.CustomerAddressUpsertWithWhereUniqueWithoutDeliveryZoneInput[];
    createMany?: Prisma.CustomerAddressCreateManyDeliveryZoneInputEnvelope;
    set?: Prisma.CustomerAddressWhereUniqueInput | Prisma.CustomerAddressWhereUniqueInput[];
    disconnect?: Prisma.CustomerAddressWhereUniqueInput | Prisma.CustomerAddressWhereUniqueInput[];
    delete?: Prisma.CustomerAddressWhereUniqueInput | Prisma.CustomerAddressWhereUniqueInput[];
    connect?: Prisma.CustomerAddressWhereUniqueInput | Prisma.CustomerAddressWhereUniqueInput[];
    update?: Prisma.CustomerAddressUpdateWithWhereUniqueWithoutDeliveryZoneInput | Prisma.CustomerAddressUpdateWithWhereUniqueWithoutDeliveryZoneInput[];
    updateMany?: Prisma.CustomerAddressUpdateManyWithWhereWithoutDeliveryZoneInput | Prisma.CustomerAddressUpdateManyWithWhereWithoutDeliveryZoneInput[];
    deleteMany?: Prisma.CustomerAddressScalarWhereInput | Prisma.CustomerAddressScalarWhereInput[];
};
export type CustomerAddressCreateNestedOneWithoutOrdersInput = {
    create?: Prisma.XOR<Prisma.CustomerAddressCreateWithoutOrdersInput, Prisma.CustomerAddressUncheckedCreateWithoutOrdersInput>;
    connectOrCreate?: Prisma.CustomerAddressCreateOrConnectWithoutOrdersInput;
    connect?: Prisma.CustomerAddressWhereUniqueInput;
};
export type CustomerAddressUpdateOneWithoutOrdersNestedInput = {
    create?: Prisma.XOR<Prisma.CustomerAddressCreateWithoutOrdersInput, Prisma.CustomerAddressUncheckedCreateWithoutOrdersInput>;
    connectOrCreate?: Prisma.CustomerAddressCreateOrConnectWithoutOrdersInput;
    upsert?: Prisma.CustomerAddressUpsertWithoutOrdersInput;
    disconnect?: Prisma.CustomerAddressWhereInput | boolean;
    delete?: Prisma.CustomerAddressWhereInput | boolean;
    connect?: Prisma.CustomerAddressWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.CustomerAddressUpdateToOneWithWhereWithoutOrdersInput, Prisma.CustomerAddressUpdateWithoutOrdersInput>, Prisma.CustomerAddressUncheckedUpdateWithoutOrdersInput>;
};
export type CustomerAddressCreateWithoutCustomerInput = {
    id?: string;
    receiverName: string;
    phone: string;
    addressLine: string;
    note?: string | null;
    isDefault?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    deliveryZone: Prisma.DeliveryZoneCreateNestedOneWithoutAddressesInput;
    orders?: Prisma.OrderCreateNestedManyWithoutDeliveryAddressInput;
};
export type CustomerAddressUncheckedCreateWithoutCustomerInput = {
    id?: string;
    receiverName: string;
    phone: string;
    addressLine: string;
    note?: string | null;
    isDefault?: boolean;
    deliveryZoneId: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    orders?: Prisma.OrderUncheckedCreateNestedManyWithoutDeliveryAddressInput;
};
export type CustomerAddressCreateOrConnectWithoutCustomerInput = {
    where: Prisma.CustomerAddressWhereUniqueInput;
    create: Prisma.XOR<Prisma.CustomerAddressCreateWithoutCustomerInput, Prisma.CustomerAddressUncheckedCreateWithoutCustomerInput>;
};
export type CustomerAddressCreateManyCustomerInputEnvelope = {
    data: Prisma.CustomerAddressCreateManyCustomerInput | Prisma.CustomerAddressCreateManyCustomerInput[];
    skipDuplicates?: boolean;
};
export type CustomerAddressUpsertWithWhereUniqueWithoutCustomerInput = {
    where: Prisma.CustomerAddressWhereUniqueInput;
    update: Prisma.XOR<Prisma.CustomerAddressUpdateWithoutCustomerInput, Prisma.CustomerAddressUncheckedUpdateWithoutCustomerInput>;
    create: Prisma.XOR<Prisma.CustomerAddressCreateWithoutCustomerInput, Prisma.CustomerAddressUncheckedCreateWithoutCustomerInput>;
};
export type CustomerAddressUpdateWithWhereUniqueWithoutCustomerInput = {
    where: Prisma.CustomerAddressWhereUniqueInput;
    data: Prisma.XOR<Prisma.CustomerAddressUpdateWithoutCustomerInput, Prisma.CustomerAddressUncheckedUpdateWithoutCustomerInput>;
};
export type CustomerAddressUpdateManyWithWhereWithoutCustomerInput = {
    where: Prisma.CustomerAddressScalarWhereInput;
    data: Prisma.XOR<Prisma.CustomerAddressUpdateManyMutationInput, Prisma.CustomerAddressUncheckedUpdateManyWithoutCustomerInput>;
};
export type CustomerAddressScalarWhereInput = {
    AND?: Prisma.CustomerAddressScalarWhereInput | Prisma.CustomerAddressScalarWhereInput[];
    OR?: Prisma.CustomerAddressScalarWhereInput[];
    NOT?: Prisma.CustomerAddressScalarWhereInput | Prisma.CustomerAddressScalarWhereInput[];
    id?: Prisma.StringFilter<"CustomerAddress"> | string;
    customerId?: Prisma.StringFilter<"CustomerAddress"> | string;
    receiverName?: Prisma.StringFilter<"CustomerAddress"> | string;
    phone?: Prisma.StringFilter<"CustomerAddress"> | string;
    addressLine?: Prisma.StringFilter<"CustomerAddress"> | string;
    note?: Prisma.StringNullableFilter<"CustomerAddress"> | string | null;
    isDefault?: Prisma.BoolFilter<"CustomerAddress"> | boolean;
    deliveryZoneId?: Prisma.StringFilter<"CustomerAddress"> | string;
    createdAt?: Prisma.DateTimeFilter<"CustomerAddress"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"CustomerAddress"> | Date | string;
    deletedAt?: Prisma.DateTimeNullableFilter<"CustomerAddress"> | Date | string | null;
};
export type CustomerAddressCreateWithoutDeliveryZoneInput = {
    id?: string;
    receiverName: string;
    phone: string;
    addressLine: string;
    note?: string | null;
    isDefault?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    customer: Prisma.UserCreateNestedOneWithoutAddressesInput;
    orders?: Prisma.OrderCreateNestedManyWithoutDeliveryAddressInput;
};
export type CustomerAddressUncheckedCreateWithoutDeliveryZoneInput = {
    id?: string;
    customerId: string;
    receiverName: string;
    phone: string;
    addressLine: string;
    note?: string | null;
    isDefault?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    orders?: Prisma.OrderUncheckedCreateNestedManyWithoutDeliveryAddressInput;
};
export type CustomerAddressCreateOrConnectWithoutDeliveryZoneInput = {
    where: Prisma.CustomerAddressWhereUniqueInput;
    create: Prisma.XOR<Prisma.CustomerAddressCreateWithoutDeliveryZoneInput, Prisma.CustomerAddressUncheckedCreateWithoutDeliveryZoneInput>;
};
export type CustomerAddressCreateManyDeliveryZoneInputEnvelope = {
    data: Prisma.CustomerAddressCreateManyDeliveryZoneInput | Prisma.CustomerAddressCreateManyDeliveryZoneInput[];
    skipDuplicates?: boolean;
};
export type CustomerAddressUpsertWithWhereUniqueWithoutDeliveryZoneInput = {
    where: Prisma.CustomerAddressWhereUniqueInput;
    update: Prisma.XOR<Prisma.CustomerAddressUpdateWithoutDeliveryZoneInput, Prisma.CustomerAddressUncheckedUpdateWithoutDeliveryZoneInput>;
    create: Prisma.XOR<Prisma.CustomerAddressCreateWithoutDeliveryZoneInput, Prisma.CustomerAddressUncheckedCreateWithoutDeliveryZoneInput>;
};
export type CustomerAddressUpdateWithWhereUniqueWithoutDeliveryZoneInput = {
    where: Prisma.CustomerAddressWhereUniqueInput;
    data: Prisma.XOR<Prisma.CustomerAddressUpdateWithoutDeliveryZoneInput, Prisma.CustomerAddressUncheckedUpdateWithoutDeliveryZoneInput>;
};
export type CustomerAddressUpdateManyWithWhereWithoutDeliveryZoneInput = {
    where: Prisma.CustomerAddressScalarWhereInput;
    data: Prisma.XOR<Prisma.CustomerAddressUpdateManyMutationInput, Prisma.CustomerAddressUncheckedUpdateManyWithoutDeliveryZoneInput>;
};
export type CustomerAddressCreateWithoutOrdersInput = {
    id?: string;
    receiverName: string;
    phone: string;
    addressLine: string;
    note?: string | null;
    isDefault?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
    customer: Prisma.UserCreateNestedOneWithoutAddressesInput;
    deliveryZone: Prisma.DeliveryZoneCreateNestedOneWithoutAddressesInput;
};
export type CustomerAddressUncheckedCreateWithoutOrdersInput = {
    id?: string;
    customerId: string;
    receiverName: string;
    phone: string;
    addressLine: string;
    note?: string | null;
    isDefault?: boolean;
    deliveryZoneId: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
};
export type CustomerAddressCreateOrConnectWithoutOrdersInput = {
    where: Prisma.CustomerAddressWhereUniqueInput;
    create: Prisma.XOR<Prisma.CustomerAddressCreateWithoutOrdersInput, Prisma.CustomerAddressUncheckedCreateWithoutOrdersInput>;
};
export type CustomerAddressUpsertWithoutOrdersInput = {
    update: Prisma.XOR<Prisma.CustomerAddressUpdateWithoutOrdersInput, Prisma.CustomerAddressUncheckedUpdateWithoutOrdersInput>;
    create: Prisma.XOR<Prisma.CustomerAddressCreateWithoutOrdersInput, Prisma.CustomerAddressUncheckedCreateWithoutOrdersInput>;
    where?: Prisma.CustomerAddressWhereInput;
};
export type CustomerAddressUpdateToOneWithWhereWithoutOrdersInput = {
    where?: Prisma.CustomerAddressWhereInput;
    data: Prisma.XOR<Prisma.CustomerAddressUpdateWithoutOrdersInput, Prisma.CustomerAddressUncheckedUpdateWithoutOrdersInput>;
};
export type CustomerAddressUpdateWithoutOrdersInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    receiverName?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.StringFieldUpdateOperationsInput | string;
    addressLine?: Prisma.StringFieldUpdateOperationsInput | string;
    note?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isDefault?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    customer?: Prisma.UserUpdateOneRequiredWithoutAddressesNestedInput;
    deliveryZone?: Prisma.DeliveryZoneUpdateOneRequiredWithoutAddressesNestedInput;
};
export type CustomerAddressUncheckedUpdateWithoutOrdersInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    customerId?: Prisma.StringFieldUpdateOperationsInput | string;
    receiverName?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.StringFieldUpdateOperationsInput | string;
    addressLine?: Prisma.StringFieldUpdateOperationsInput | string;
    note?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isDefault?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    deliveryZoneId?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type CustomerAddressCreateManyCustomerInput = {
    id?: string;
    receiverName: string;
    phone: string;
    addressLine: string;
    note?: string | null;
    isDefault?: boolean;
    deliveryZoneId: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
};
export type CustomerAddressUpdateWithoutCustomerInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    receiverName?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.StringFieldUpdateOperationsInput | string;
    addressLine?: Prisma.StringFieldUpdateOperationsInput | string;
    note?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isDefault?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    deliveryZone?: Prisma.DeliveryZoneUpdateOneRequiredWithoutAddressesNestedInput;
    orders?: Prisma.OrderUpdateManyWithoutDeliveryAddressNestedInput;
};
export type CustomerAddressUncheckedUpdateWithoutCustomerInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    receiverName?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.StringFieldUpdateOperationsInput | string;
    addressLine?: Prisma.StringFieldUpdateOperationsInput | string;
    note?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isDefault?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    deliveryZoneId?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    orders?: Prisma.OrderUncheckedUpdateManyWithoutDeliveryAddressNestedInput;
};
export type CustomerAddressUncheckedUpdateManyWithoutCustomerInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    receiverName?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.StringFieldUpdateOperationsInput | string;
    addressLine?: Prisma.StringFieldUpdateOperationsInput | string;
    note?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isDefault?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    deliveryZoneId?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type CustomerAddressCreateManyDeliveryZoneInput = {
    id?: string;
    customerId: string;
    receiverName: string;
    phone: string;
    addressLine: string;
    note?: string | null;
    isDefault?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    deletedAt?: Date | string | null;
};
export type CustomerAddressUpdateWithoutDeliveryZoneInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    receiverName?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.StringFieldUpdateOperationsInput | string;
    addressLine?: Prisma.StringFieldUpdateOperationsInput | string;
    note?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isDefault?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    customer?: Prisma.UserUpdateOneRequiredWithoutAddressesNestedInput;
    orders?: Prisma.OrderUpdateManyWithoutDeliveryAddressNestedInput;
};
export type CustomerAddressUncheckedUpdateWithoutDeliveryZoneInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    customerId?: Prisma.StringFieldUpdateOperationsInput | string;
    receiverName?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.StringFieldUpdateOperationsInput | string;
    addressLine?: Prisma.StringFieldUpdateOperationsInput | string;
    note?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isDefault?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    orders?: Prisma.OrderUncheckedUpdateManyWithoutDeliveryAddressNestedInput;
};
export type CustomerAddressUncheckedUpdateManyWithoutDeliveryZoneInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    customerId?: Prisma.StringFieldUpdateOperationsInput | string;
    receiverName?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.StringFieldUpdateOperationsInput | string;
    addressLine?: Prisma.StringFieldUpdateOperationsInput | string;
    note?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isDefault?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type CustomerAddressCountOutputType = {
    orders: number;
};
export type CustomerAddressCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    orders?: boolean | CustomerAddressCountOutputTypeCountOrdersArgs;
};
export type CustomerAddressCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CustomerAddressCountOutputTypeSelect<ExtArgs> | null;
};
export type CustomerAddressCountOutputTypeCountOrdersArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.OrderWhereInput;
};
export type CustomerAddressSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    customerId?: boolean;
    receiverName?: boolean;
    phone?: boolean;
    addressLine?: boolean;
    note?: boolean;
    isDefault?: boolean;
    deliveryZoneId?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    deletedAt?: boolean;
    customer?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    deliveryZone?: boolean | Prisma.DeliveryZoneDefaultArgs<ExtArgs>;
    orders?: boolean | Prisma.CustomerAddress$ordersArgs<ExtArgs>;
    _count?: boolean | Prisma.CustomerAddressCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["customerAddress"]>;
export type CustomerAddressSelectScalar = {
    id?: boolean;
    customerId?: boolean;
    receiverName?: boolean;
    phone?: boolean;
    addressLine?: boolean;
    note?: boolean;
    isDefault?: boolean;
    deliveryZoneId?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    deletedAt?: boolean;
};
export type CustomerAddressOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "customerId" | "receiverName" | "phone" | "addressLine" | "note" | "isDefault" | "deliveryZoneId" | "createdAt" | "updatedAt" | "deletedAt", ExtArgs["result"]["customerAddress"]>;
export type CustomerAddressInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    customer?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    deliveryZone?: boolean | Prisma.DeliveryZoneDefaultArgs<ExtArgs>;
    orders?: boolean | Prisma.CustomerAddress$ordersArgs<ExtArgs>;
    _count?: boolean | Prisma.CustomerAddressCountOutputTypeDefaultArgs<ExtArgs>;
};
export type $CustomerAddressPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "CustomerAddress";
    objects: {
        customer: Prisma.$UserPayload<ExtArgs>;
        deliveryZone: Prisma.$DeliveryZonePayload<ExtArgs>;
        orders: Prisma.$OrderPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        customerId: string;
        receiverName: string;
        phone: string;
        addressLine: string;
        note: string | null;
        isDefault: boolean;
        deliveryZoneId: string;
        createdAt: Date;
        updatedAt: Date;
        deletedAt: Date | null;
    }, ExtArgs["result"]["customerAddress"]>;
    composites: {};
};
export type CustomerAddressGetPayload<S extends boolean | null | undefined | CustomerAddressDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$CustomerAddressPayload, S>;
export type CustomerAddressCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<CustomerAddressFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: CustomerAddressCountAggregateInputType | true;
};
export interface CustomerAddressDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['CustomerAddress'];
        meta: {
            name: 'CustomerAddress';
        };
    };
    findUnique<T extends CustomerAddressFindUniqueArgs>(args: Prisma.SelectSubset<T, CustomerAddressFindUniqueArgs<ExtArgs>>): Prisma.Prisma__CustomerAddressClient<runtime.Types.Result.GetResult<Prisma.$CustomerAddressPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends CustomerAddressFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, CustomerAddressFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__CustomerAddressClient<runtime.Types.Result.GetResult<Prisma.$CustomerAddressPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends CustomerAddressFindFirstArgs>(args?: Prisma.SelectSubset<T, CustomerAddressFindFirstArgs<ExtArgs>>): Prisma.Prisma__CustomerAddressClient<runtime.Types.Result.GetResult<Prisma.$CustomerAddressPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends CustomerAddressFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, CustomerAddressFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__CustomerAddressClient<runtime.Types.Result.GetResult<Prisma.$CustomerAddressPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends CustomerAddressFindManyArgs>(args?: Prisma.SelectSubset<T, CustomerAddressFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$CustomerAddressPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends CustomerAddressCreateArgs>(args: Prisma.SelectSubset<T, CustomerAddressCreateArgs<ExtArgs>>): Prisma.Prisma__CustomerAddressClient<runtime.Types.Result.GetResult<Prisma.$CustomerAddressPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends CustomerAddressCreateManyArgs>(args?: Prisma.SelectSubset<T, CustomerAddressCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    delete<T extends CustomerAddressDeleteArgs>(args: Prisma.SelectSubset<T, CustomerAddressDeleteArgs<ExtArgs>>): Prisma.Prisma__CustomerAddressClient<runtime.Types.Result.GetResult<Prisma.$CustomerAddressPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends CustomerAddressUpdateArgs>(args: Prisma.SelectSubset<T, CustomerAddressUpdateArgs<ExtArgs>>): Prisma.Prisma__CustomerAddressClient<runtime.Types.Result.GetResult<Prisma.$CustomerAddressPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends CustomerAddressDeleteManyArgs>(args?: Prisma.SelectSubset<T, CustomerAddressDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends CustomerAddressUpdateManyArgs>(args: Prisma.SelectSubset<T, CustomerAddressUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    upsert<T extends CustomerAddressUpsertArgs>(args: Prisma.SelectSubset<T, CustomerAddressUpsertArgs<ExtArgs>>): Prisma.Prisma__CustomerAddressClient<runtime.Types.Result.GetResult<Prisma.$CustomerAddressPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends CustomerAddressCountArgs>(args?: Prisma.Subset<T, CustomerAddressCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], CustomerAddressCountAggregateOutputType> : number>;
    aggregate<T extends CustomerAddressAggregateArgs>(args: Prisma.Subset<T, CustomerAddressAggregateArgs>): Prisma.PrismaPromise<GetCustomerAddressAggregateType<T>>;
    groupBy<T extends CustomerAddressGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: CustomerAddressGroupByArgs['orderBy'];
    } : {
        orderBy?: CustomerAddressGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, CustomerAddressGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetCustomerAddressGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: CustomerAddressFieldRefs;
}
export interface Prisma__CustomerAddressClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    customer<T extends Prisma.UserDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.UserDefaultArgs<ExtArgs>>): Prisma.Prisma__UserClient<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    deliveryZone<T extends Prisma.DeliveryZoneDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.DeliveryZoneDefaultArgs<ExtArgs>>): Prisma.Prisma__DeliveryZoneClient<runtime.Types.Result.GetResult<Prisma.$DeliveryZonePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    orders<T extends Prisma.CustomerAddress$ordersArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.CustomerAddress$ordersArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$OrderPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface CustomerAddressFieldRefs {
    readonly id: Prisma.FieldRef<"CustomerAddress", 'String'>;
    readonly customerId: Prisma.FieldRef<"CustomerAddress", 'String'>;
    readonly receiverName: Prisma.FieldRef<"CustomerAddress", 'String'>;
    readonly phone: Prisma.FieldRef<"CustomerAddress", 'String'>;
    readonly addressLine: Prisma.FieldRef<"CustomerAddress", 'String'>;
    readonly note: Prisma.FieldRef<"CustomerAddress", 'String'>;
    readonly isDefault: Prisma.FieldRef<"CustomerAddress", 'Boolean'>;
    readonly deliveryZoneId: Prisma.FieldRef<"CustomerAddress", 'String'>;
    readonly createdAt: Prisma.FieldRef<"CustomerAddress", 'DateTime'>;
    readonly updatedAt: Prisma.FieldRef<"CustomerAddress", 'DateTime'>;
    readonly deletedAt: Prisma.FieldRef<"CustomerAddress", 'DateTime'>;
}
export type CustomerAddressFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CustomerAddressSelect<ExtArgs> | null;
    omit?: Prisma.CustomerAddressOmit<ExtArgs> | null;
    include?: Prisma.CustomerAddressInclude<ExtArgs> | null;
    where: Prisma.CustomerAddressWhereUniqueInput;
};
export type CustomerAddressFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CustomerAddressSelect<ExtArgs> | null;
    omit?: Prisma.CustomerAddressOmit<ExtArgs> | null;
    include?: Prisma.CustomerAddressInclude<ExtArgs> | null;
    where: Prisma.CustomerAddressWhereUniqueInput;
};
export type CustomerAddressFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CustomerAddressSelect<ExtArgs> | null;
    omit?: Prisma.CustomerAddressOmit<ExtArgs> | null;
    include?: Prisma.CustomerAddressInclude<ExtArgs> | null;
    where?: Prisma.CustomerAddressWhereInput;
    orderBy?: Prisma.CustomerAddressOrderByWithRelationInput | Prisma.CustomerAddressOrderByWithRelationInput[];
    cursor?: Prisma.CustomerAddressWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.CustomerAddressScalarFieldEnum | Prisma.CustomerAddressScalarFieldEnum[];
};
export type CustomerAddressFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CustomerAddressSelect<ExtArgs> | null;
    omit?: Prisma.CustomerAddressOmit<ExtArgs> | null;
    include?: Prisma.CustomerAddressInclude<ExtArgs> | null;
    where?: Prisma.CustomerAddressWhereInput;
    orderBy?: Prisma.CustomerAddressOrderByWithRelationInput | Prisma.CustomerAddressOrderByWithRelationInput[];
    cursor?: Prisma.CustomerAddressWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.CustomerAddressScalarFieldEnum | Prisma.CustomerAddressScalarFieldEnum[];
};
export type CustomerAddressFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CustomerAddressSelect<ExtArgs> | null;
    omit?: Prisma.CustomerAddressOmit<ExtArgs> | null;
    include?: Prisma.CustomerAddressInclude<ExtArgs> | null;
    where?: Prisma.CustomerAddressWhereInput;
    orderBy?: Prisma.CustomerAddressOrderByWithRelationInput | Prisma.CustomerAddressOrderByWithRelationInput[];
    cursor?: Prisma.CustomerAddressWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.CustomerAddressScalarFieldEnum | Prisma.CustomerAddressScalarFieldEnum[];
};
export type CustomerAddressCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CustomerAddressSelect<ExtArgs> | null;
    omit?: Prisma.CustomerAddressOmit<ExtArgs> | null;
    include?: Prisma.CustomerAddressInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.CustomerAddressCreateInput, Prisma.CustomerAddressUncheckedCreateInput>;
};
export type CustomerAddressCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.CustomerAddressCreateManyInput | Prisma.CustomerAddressCreateManyInput[];
    skipDuplicates?: boolean;
};
export type CustomerAddressUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CustomerAddressSelect<ExtArgs> | null;
    omit?: Prisma.CustomerAddressOmit<ExtArgs> | null;
    include?: Prisma.CustomerAddressInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.CustomerAddressUpdateInput, Prisma.CustomerAddressUncheckedUpdateInput>;
    where: Prisma.CustomerAddressWhereUniqueInput;
};
export type CustomerAddressUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.CustomerAddressUpdateManyMutationInput, Prisma.CustomerAddressUncheckedUpdateManyInput>;
    where?: Prisma.CustomerAddressWhereInput;
    limit?: number;
};
export type CustomerAddressUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CustomerAddressSelect<ExtArgs> | null;
    omit?: Prisma.CustomerAddressOmit<ExtArgs> | null;
    include?: Prisma.CustomerAddressInclude<ExtArgs> | null;
    where: Prisma.CustomerAddressWhereUniqueInput;
    create: Prisma.XOR<Prisma.CustomerAddressCreateInput, Prisma.CustomerAddressUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.CustomerAddressUpdateInput, Prisma.CustomerAddressUncheckedUpdateInput>;
};
export type CustomerAddressDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CustomerAddressSelect<ExtArgs> | null;
    omit?: Prisma.CustomerAddressOmit<ExtArgs> | null;
    include?: Prisma.CustomerAddressInclude<ExtArgs> | null;
    where: Prisma.CustomerAddressWhereUniqueInput;
};
export type CustomerAddressDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.CustomerAddressWhereInput;
    limit?: number;
};
export type CustomerAddress$ordersArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.OrderSelect<ExtArgs> | null;
    omit?: Prisma.OrderOmit<ExtArgs> | null;
    include?: Prisma.OrderInclude<ExtArgs> | null;
    where?: Prisma.OrderWhereInput;
    orderBy?: Prisma.OrderOrderByWithRelationInput | Prisma.OrderOrderByWithRelationInput[];
    cursor?: Prisma.OrderWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.OrderScalarFieldEnum | Prisma.OrderScalarFieldEnum[];
};
export type CustomerAddressDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CustomerAddressSelect<ExtArgs> | null;
    omit?: Prisma.CustomerAddressOmit<ExtArgs> | null;
    include?: Prisma.CustomerAddressInclude<ExtArgs> | null;
};
