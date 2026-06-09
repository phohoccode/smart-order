import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type PromotionUsageModel = runtime.Types.Result.DefaultSelection<Prisma.$PromotionUsagePayload>;
export type AggregatePromotionUsage = {
    _count: PromotionUsageCountAggregateOutputType | null;
    _avg: PromotionUsageAvgAggregateOutputType | null;
    _sum: PromotionUsageSumAggregateOutputType | null;
    _min: PromotionUsageMinAggregateOutputType | null;
    _max: PromotionUsageMaxAggregateOutputType | null;
};
export type PromotionUsageAvgAggregateOutputType = {
    discountAmount: runtime.Decimal | null;
};
export type PromotionUsageSumAggregateOutputType = {
    discountAmount: runtime.Decimal | null;
};
export type PromotionUsageMinAggregateOutputType = {
    id: string | null;
    promotionId: string | null;
    orderId: string | null;
    customerId: string | null;
    discountAmount: runtime.Decimal | null;
    createdAt: Date | null;
};
export type PromotionUsageMaxAggregateOutputType = {
    id: string | null;
    promotionId: string | null;
    orderId: string | null;
    customerId: string | null;
    discountAmount: runtime.Decimal | null;
    createdAt: Date | null;
};
export type PromotionUsageCountAggregateOutputType = {
    id: number;
    promotionId: number;
    orderId: number;
    customerId: number;
    discountAmount: number;
    createdAt: number;
    _all: number;
};
export type PromotionUsageAvgAggregateInputType = {
    discountAmount?: true;
};
export type PromotionUsageSumAggregateInputType = {
    discountAmount?: true;
};
export type PromotionUsageMinAggregateInputType = {
    id?: true;
    promotionId?: true;
    orderId?: true;
    customerId?: true;
    discountAmount?: true;
    createdAt?: true;
};
export type PromotionUsageMaxAggregateInputType = {
    id?: true;
    promotionId?: true;
    orderId?: true;
    customerId?: true;
    discountAmount?: true;
    createdAt?: true;
};
export type PromotionUsageCountAggregateInputType = {
    id?: true;
    promotionId?: true;
    orderId?: true;
    customerId?: true;
    discountAmount?: true;
    createdAt?: true;
    _all?: true;
};
export type PromotionUsageAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.PromotionUsageWhereInput;
    orderBy?: Prisma.PromotionUsageOrderByWithRelationInput | Prisma.PromotionUsageOrderByWithRelationInput[];
    cursor?: Prisma.PromotionUsageWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | PromotionUsageCountAggregateInputType;
    _avg?: PromotionUsageAvgAggregateInputType;
    _sum?: PromotionUsageSumAggregateInputType;
    _min?: PromotionUsageMinAggregateInputType;
    _max?: PromotionUsageMaxAggregateInputType;
};
export type GetPromotionUsageAggregateType<T extends PromotionUsageAggregateArgs> = {
    [P in keyof T & keyof AggregatePromotionUsage]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregatePromotionUsage[P]> : Prisma.GetScalarType<T[P], AggregatePromotionUsage[P]>;
};
export type PromotionUsageGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.PromotionUsageWhereInput;
    orderBy?: Prisma.PromotionUsageOrderByWithAggregationInput | Prisma.PromotionUsageOrderByWithAggregationInput[];
    by: Prisma.PromotionUsageScalarFieldEnum[] | Prisma.PromotionUsageScalarFieldEnum;
    having?: Prisma.PromotionUsageScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: PromotionUsageCountAggregateInputType | true;
    _avg?: PromotionUsageAvgAggregateInputType;
    _sum?: PromotionUsageSumAggregateInputType;
    _min?: PromotionUsageMinAggregateInputType;
    _max?: PromotionUsageMaxAggregateInputType;
};
export type PromotionUsageGroupByOutputType = {
    id: string;
    promotionId: string;
    orderId: string;
    customerId: string | null;
    discountAmount: runtime.Decimal;
    createdAt: Date;
    _count: PromotionUsageCountAggregateOutputType | null;
    _avg: PromotionUsageAvgAggregateOutputType | null;
    _sum: PromotionUsageSumAggregateOutputType | null;
    _min: PromotionUsageMinAggregateOutputType | null;
    _max: PromotionUsageMaxAggregateOutputType | null;
};
export type GetPromotionUsageGroupByPayload<T extends PromotionUsageGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<PromotionUsageGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof PromotionUsageGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], PromotionUsageGroupByOutputType[P]> : Prisma.GetScalarType<T[P], PromotionUsageGroupByOutputType[P]>;
}>>;
export type PromotionUsageWhereInput = {
    AND?: Prisma.PromotionUsageWhereInput | Prisma.PromotionUsageWhereInput[];
    OR?: Prisma.PromotionUsageWhereInput[];
    NOT?: Prisma.PromotionUsageWhereInput | Prisma.PromotionUsageWhereInput[];
    id?: Prisma.StringFilter<"PromotionUsage"> | string;
    promotionId?: Prisma.StringFilter<"PromotionUsage"> | string;
    orderId?: Prisma.StringFilter<"PromotionUsage"> | string;
    customerId?: Prisma.StringNullableFilter<"PromotionUsage"> | string | null;
    discountAmount?: Prisma.DecimalFilter<"PromotionUsage"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    createdAt?: Prisma.DateTimeFilter<"PromotionUsage"> | Date | string;
    promotion?: Prisma.XOR<Prisma.PromotionScalarRelationFilter, Prisma.PromotionWhereInput>;
    order?: Prisma.XOR<Prisma.OrderScalarRelationFilter, Prisma.OrderWhereInput>;
    customer?: Prisma.XOR<Prisma.UserNullableScalarRelationFilter, Prisma.UserWhereInput> | null;
};
export type PromotionUsageOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    promotionId?: Prisma.SortOrder;
    orderId?: Prisma.SortOrder;
    customerId?: Prisma.SortOrderInput | Prisma.SortOrder;
    discountAmount?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    promotion?: Prisma.PromotionOrderByWithRelationInput;
    order?: Prisma.OrderOrderByWithRelationInput;
    customer?: Prisma.UserOrderByWithRelationInput;
    _relevance?: Prisma.PromotionUsageOrderByRelevanceInput;
};
export type PromotionUsageWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    promotionId_orderId?: Prisma.PromotionUsagePromotionIdOrderIdCompoundUniqueInput;
    AND?: Prisma.PromotionUsageWhereInput | Prisma.PromotionUsageWhereInput[];
    OR?: Prisma.PromotionUsageWhereInput[];
    NOT?: Prisma.PromotionUsageWhereInput | Prisma.PromotionUsageWhereInput[];
    promotionId?: Prisma.StringFilter<"PromotionUsage"> | string;
    orderId?: Prisma.StringFilter<"PromotionUsage"> | string;
    customerId?: Prisma.StringNullableFilter<"PromotionUsage"> | string | null;
    discountAmount?: Prisma.DecimalFilter<"PromotionUsage"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    createdAt?: Prisma.DateTimeFilter<"PromotionUsage"> | Date | string;
    promotion?: Prisma.XOR<Prisma.PromotionScalarRelationFilter, Prisma.PromotionWhereInput>;
    order?: Prisma.XOR<Prisma.OrderScalarRelationFilter, Prisma.OrderWhereInput>;
    customer?: Prisma.XOR<Prisma.UserNullableScalarRelationFilter, Prisma.UserWhereInput> | null;
}, "id" | "promotionId_orderId">;
export type PromotionUsageOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    promotionId?: Prisma.SortOrder;
    orderId?: Prisma.SortOrder;
    customerId?: Prisma.SortOrderInput | Prisma.SortOrder;
    discountAmount?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    _count?: Prisma.PromotionUsageCountOrderByAggregateInput;
    _avg?: Prisma.PromotionUsageAvgOrderByAggregateInput;
    _max?: Prisma.PromotionUsageMaxOrderByAggregateInput;
    _min?: Prisma.PromotionUsageMinOrderByAggregateInput;
    _sum?: Prisma.PromotionUsageSumOrderByAggregateInput;
};
export type PromotionUsageScalarWhereWithAggregatesInput = {
    AND?: Prisma.PromotionUsageScalarWhereWithAggregatesInput | Prisma.PromotionUsageScalarWhereWithAggregatesInput[];
    OR?: Prisma.PromotionUsageScalarWhereWithAggregatesInput[];
    NOT?: Prisma.PromotionUsageScalarWhereWithAggregatesInput | Prisma.PromotionUsageScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"PromotionUsage"> | string;
    promotionId?: Prisma.StringWithAggregatesFilter<"PromotionUsage"> | string;
    orderId?: Prisma.StringWithAggregatesFilter<"PromotionUsage"> | string;
    customerId?: Prisma.StringNullableWithAggregatesFilter<"PromotionUsage"> | string | null;
    discountAmount?: Prisma.DecimalWithAggregatesFilter<"PromotionUsage"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"PromotionUsage"> | Date | string;
};
export type PromotionUsageCreateInput = {
    id?: string;
    discountAmount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    createdAt?: Date | string;
    promotion: Prisma.PromotionCreateNestedOneWithoutUsagesInput;
    order: Prisma.OrderCreateNestedOneWithoutPromotionUsagesInput;
    customer?: Prisma.UserCreateNestedOneWithoutPromotionUsagesInput;
};
export type PromotionUsageUncheckedCreateInput = {
    id?: string;
    promotionId: string;
    orderId: string;
    customerId?: string | null;
    discountAmount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    createdAt?: Date | string;
};
export type PromotionUsageUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    discountAmount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    promotion?: Prisma.PromotionUpdateOneRequiredWithoutUsagesNestedInput;
    order?: Prisma.OrderUpdateOneRequiredWithoutPromotionUsagesNestedInput;
    customer?: Prisma.UserUpdateOneWithoutPromotionUsagesNestedInput;
};
export type PromotionUsageUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    promotionId?: Prisma.StringFieldUpdateOperationsInput | string;
    orderId?: Prisma.StringFieldUpdateOperationsInput | string;
    customerId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    discountAmount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type PromotionUsageCreateManyInput = {
    id?: string;
    promotionId: string;
    orderId: string;
    customerId?: string | null;
    discountAmount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    createdAt?: Date | string;
};
export type PromotionUsageUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    discountAmount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type PromotionUsageUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    promotionId?: Prisma.StringFieldUpdateOperationsInput | string;
    orderId?: Prisma.StringFieldUpdateOperationsInput | string;
    customerId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    discountAmount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type PromotionUsageListRelationFilter = {
    every?: Prisma.PromotionUsageWhereInput;
    some?: Prisma.PromotionUsageWhereInput;
    none?: Prisma.PromotionUsageWhereInput;
};
export type PromotionUsageOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type PromotionUsageOrderByRelevanceInput = {
    fields: Prisma.PromotionUsageOrderByRelevanceFieldEnum | Prisma.PromotionUsageOrderByRelevanceFieldEnum[];
    sort: Prisma.SortOrder;
    search: string;
};
export type PromotionUsagePromotionIdOrderIdCompoundUniqueInput = {
    promotionId: string;
    orderId: string;
};
export type PromotionUsageCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    promotionId?: Prisma.SortOrder;
    orderId?: Prisma.SortOrder;
    customerId?: Prisma.SortOrder;
    discountAmount?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
};
export type PromotionUsageAvgOrderByAggregateInput = {
    discountAmount?: Prisma.SortOrder;
};
export type PromotionUsageMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    promotionId?: Prisma.SortOrder;
    orderId?: Prisma.SortOrder;
    customerId?: Prisma.SortOrder;
    discountAmount?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
};
export type PromotionUsageMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    promotionId?: Prisma.SortOrder;
    orderId?: Prisma.SortOrder;
    customerId?: Prisma.SortOrder;
    discountAmount?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
};
export type PromotionUsageSumOrderByAggregateInput = {
    discountAmount?: Prisma.SortOrder;
};
export type PromotionUsageCreateNestedManyWithoutCustomerInput = {
    create?: Prisma.XOR<Prisma.PromotionUsageCreateWithoutCustomerInput, Prisma.PromotionUsageUncheckedCreateWithoutCustomerInput> | Prisma.PromotionUsageCreateWithoutCustomerInput[] | Prisma.PromotionUsageUncheckedCreateWithoutCustomerInput[];
    connectOrCreate?: Prisma.PromotionUsageCreateOrConnectWithoutCustomerInput | Prisma.PromotionUsageCreateOrConnectWithoutCustomerInput[];
    createMany?: Prisma.PromotionUsageCreateManyCustomerInputEnvelope;
    connect?: Prisma.PromotionUsageWhereUniqueInput | Prisma.PromotionUsageWhereUniqueInput[];
};
export type PromotionUsageUncheckedCreateNestedManyWithoutCustomerInput = {
    create?: Prisma.XOR<Prisma.PromotionUsageCreateWithoutCustomerInput, Prisma.PromotionUsageUncheckedCreateWithoutCustomerInput> | Prisma.PromotionUsageCreateWithoutCustomerInput[] | Prisma.PromotionUsageUncheckedCreateWithoutCustomerInput[];
    connectOrCreate?: Prisma.PromotionUsageCreateOrConnectWithoutCustomerInput | Prisma.PromotionUsageCreateOrConnectWithoutCustomerInput[];
    createMany?: Prisma.PromotionUsageCreateManyCustomerInputEnvelope;
    connect?: Prisma.PromotionUsageWhereUniqueInput | Prisma.PromotionUsageWhereUniqueInput[];
};
export type PromotionUsageUpdateManyWithoutCustomerNestedInput = {
    create?: Prisma.XOR<Prisma.PromotionUsageCreateWithoutCustomerInput, Prisma.PromotionUsageUncheckedCreateWithoutCustomerInput> | Prisma.PromotionUsageCreateWithoutCustomerInput[] | Prisma.PromotionUsageUncheckedCreateWithoutCustomerInput[];
    connectOrCreate?: Prisma.PromotionUsageCreateOrConnectWithoutCustomerInput | Prisma.PromotionUsageCreateOrConnectWithoutCustomerInput[];
    upsert?: Prisma.PromotionUsageUpsertWithWhereUniqueWithoutCustomerInput | Prisma.PromotionUsageUpsertWithWhereUniqueWithoutCustomerInput[];
    createMany?: Prisma.PromotionUsageCreateManyCustomerInputEnvelope;
    set?: Prisma.PromotionUsageWhereUniqueInput | Prisma.PromotionUsageWhereUniqueInput[];
    disconnect?: Prisma.PromotionUsageWhereUniqueInput | Prisma.PromotionUsageWhereUniqueInput[];
    delete?: Prisma.PromotionUsageWhereUniqueInput | Prisma.PromotionUsageWhereUniqueInput[];
    connect?: Prisma.PromotionUsageWhereUniqueInput | Prisma.PromotionUsageWhereUniqueInput[];
    update?: Prisma.PromotionUsageUpdateWithWhereUniqueWithoutCustomerInput | Prisma.PromotionUsageUpdateWithWhereUniqueWithoutCustomerInput[];
    updateMany?: Prisma.PromotionUsageUpdateManyWithWhereWithoutCustomerInput | Prisma.PromotionUsageUpdateManyWithWhereWithoutCustomerInput[];
    deleteMany?: Prisma.PromotionUsageScalarWhereInput | Prisma.PromotionUsageScalarWhereInput[];
};
export type PromotionUsageUncheckedUpdateManyWithoutCustomerNestedInput = {
    create?: Prisma.XOR<Prisma.PromotionUsageCreateWithoutCustomerInput, Prisma.PromotionUsageUncheckedCreateWithoutCustomerInput> | Prisma.PromotionUsageCreateWithoutCustomerInput[] | Prisma.PromotionUsageUncheckedCreateWithoutCustomerInput[];
    connectOrCreate?: Prisma.PromotionUsageCreateOrConnectWithoutCustomerInput | Prisma.PromotionUsageCreateOrConnectWithoutCustomerInput[];
    upsert?: Prisma.PromotionUsageUpsertWithWhereUniqueWithoutCustomerInput | Prisma.PromotionUsageUpsertWithWhereUniqueWithoutCustomerInput[];
    createMany?: Prisma.PromotionUsageCreateManyCustomerInputEnvelope;
    set?: Prisma.PromotionUsageWhereUniqueInput | Prisma.PromotionUsageWhereUniqueInput[];
    disconnect?: Prisma.PromotionUsageWhereUniqueInput | Prisma.PromotionUsageWhereUniqueInput[];
    delete?: Prisma.PromotionUsageWhereUniqueInput | Prisma.PromotionUsageWhereUniqueInput[];
    connect?: Prisma.PromotionUsageWhereUniqueInput | Prisma.PromotionUsageWhereUniqueInput[];
    update?: Prisma.PromotionUsageUpdateWithWhereUniqueWithoutCustomerInput | Prisma.PromotionUsageUpdateWithWhereUniqueWithoutCustomerInput[];
    updateMany?: Prisma.PromotionUsageUpdateManyWithWhereWithoutCustomerInput | Prisma.PromotionUsageUpdateManyWithWhereWithoutCustomerInput[];
    deleteMany?: Prisma.PromotionUsageScalarWhereInput | Prisma.PromotionUsageScalarWhereInput[];
};
export type PromotionUsageCreateNestedManyWithoutOrderInput = {
    create?: Prisma.XOR<Prisma.PromotionUsageCreateWithoutOrderInput, Prisma.PromotionUsageUncheckedCreateWithoutOrderInput> | Prisma.PromotionUsageCreateWithoutOrderInput[] | Prisma.PromotionUsageUncheckedCreateWithoutOrderInput[];
    connectOrCreate?: Prisma.PromotionUsageCreateOrConnectWithoutOrderInput | Prisma.PromotionUsageCreateOrConnectWithoutOrderInput[];
    createMany?: Prisma.PromotionUsageCreateManyOrderInputEnvelope;
    connect?: Prisma.PromotionUsageWhereUniqueInput | Prisma.PromotionUsageWhereUniqueInput[];
};
export type PromotionUsageUncheckedCreateNestedManyWithoutOrderInput = {
    create?: Prisma.XOR<Prisma.PromotionUsageCreateWithoutOrderInput, Prisma.PromotionUsageUncheckedCreateWithoutOrderInput> | Prisma.PromotionUsageCreateWithoutOrderInput[] | Prisma.PromotionUsageUncheckedCreateWithoutOrderInput[];
    connectOrCreate?: Prisma.PromotionUsageCreateOrConnectWithoutOrderInput | Prisma.PromotionUsageCreateOrConnectWithoutOrderInput[];
    createMany?: Prisma.PromotionUsageCreateManyOrderInputEnvelope;
    connect?: Prisma.PromotionUsageWhereUniqueInput | Prisma.PromotionUsageWhereUniqueInput[];
};
export type PromotionUsageUpdateManyWithoutOrderNestedInput = {
    create?: Prisma.XOR<Prisma.PromotionUsageCreateWithoutOrderInput, Prisma.PromotionUsageUncheckedCreateWithoutOrderInput> | Prisma.PromotionUsageCreateWithoutOrderInput[] | Prisma.PromotionUsageUncheckedCreateWithoutOrderInput[];
    connectOrCreate?: Prisma.PromotionUsageCreateOrConnectWithoutOrderInput | Prisma.PromotionUsageCreateOrConnectWithoutOrderInput[];
    upsert?: Prisma.PromotionUsageUpsertWithWhereUniqueWithoutOrderInput | Prisma.PromotionUsageUpsertWithWhereUniqueWithoutOrderInput[];
    createMany?: Prisma.PromotionUsageCreateManyOrderInputEnvelope;
    set?: Prisma.PromotionUsageWhereUniqueInput | Prisma.PromotionUsageWhereUniqueInput[];
    disconnect?: Prisma.PromotionUsageWhereUniqueInput | Prisma.PromotionUsageWhereUniqueInput[];
    delete?: Prisma.PromotionUsageWhereUniqueInput | Prisma.PromotionUsageWhereUniqueInput[];
    connect?: Prisma.PromotionUsageWhereUniqueInput | Prisma.PromotionUsageWhereUniqueInput[];
    update?: Prisma.PromotionUsageUpdateWithWhereUniqueWithoutOrderInput | Prisma.PromotionUsageUpdateWithWhereUniqueWithoutOrderInput[];
    updateMany?: Prisma.PromotionUsageUpdateManyWithWhereWithoutOrderInput | Prisma.PromotionUsageUpdateManyWithWhereWithoutOrderInput[];
    deleteMany?: Prisma.PromotionUsageScalarWhereInput | Prisma.PromotionUsageScalarWhereInput[];
};
export type PromotionUsageUncheckedUpdateManyWithoutOrderNestedInput = {
    create?: Prisma.XOR<Prisma.PromotionUsageCreateWithoutOrderInput, Prisma.PromotionUsageUncheckedCreateWithoutOrderInput> | Prisma.PromotionUsageCreateWithoutOrderInput[] | Prisma.PromotionUsageUncheckedCreateWithoutOrderInput[];
    connectOrCreate?: Prisma.PromotionUsageCreateOrConnectWithoutOrderInput | Prisma.PromotionUsageCreateOrConnectWithoutOrderInput[];
    upsert?: Prisma.PromotionUsageUpsertWithWhereUniqueWithoutOrderInput | Prisma.PromotionUsageUpsertWithWhereUniqueWithoutOrderInput[];
    createMany?: Prisma.PromotionUsageCreateManyOrderInputEnvelope;
    set?: Prisma.PromotionUsageWhereUniqueInput | Prisma.PromotionUsageWhereUniqueInput[];
    disconnect?: Prisma.PromotionUsageWhereUniqueInput | Prisma.PromotionUsageWhereUniqueInput[];
    delete?: Prisma.PromotionUsageWhereUniqueInput | Prisma.PromotionUsageWhereUniqueInput[];
    connect?: Prisma.PromotionUsageWhereUniqueInput | Prisma.PromotionUsageWhereUniqueInput[];
    update?: Prisma.PromotionUsageUpdateWithWhereUniqueWithoutOrderInput | Prisma.PromotionUsageUpdateWithWhereUniqueWithoutOrderInput[];
    updateMany?: Prisma.PromotionUsageUpdateManyWithWhereWithoutOrderInput | Prisma.PromotionUsageUpdateManyWithWhereWithoutOrderInput[];
    deleteMany?: Prisma.PromotionUsageScalarWhereInput | Prisma.PromotionUsageScalarWhereInput[];
};
export type PromotionUsageCreateNestedManyWithoutPromotionInput = {
    create?: Prisma.XOR<Prisma.PromotionUsageCreateWithoutPromotionInput, Prisma.PromotionUsageUncheckedCreateWithoutPromotionInput> | Prisma.PromotionUsageCreateWithoutPromotionInput[] | Prisma.PromotionUsageUncheckedCreateWithoutPromotionInput[];
    connectOrCreate?: Prisma.PromotionUsageCreateOrConnectWithoutPromotionInput | Prisma.PromotionUsageCreateOrConnectWithoutPromotionInput[];
    createMany?: Prisma.PromotionUsageCreateManyPromotionInputEnvelope;
    connect?: Prisma.PromotionUsageWhereUniqueInput | Prisma.PromotionUsageWhereUniqueInput[];
};
export type PromotionUsageUncheckedCreateNestedManyWithoutPromotionInput = {
    create?: Prisma.XOR<Prisma.PromotionUsageCreateWithoutPromotionInput, Prisma.PromotionUsageUncheckedCreateWithoutPromotionInput> | Prisma.PromotionUsageCreateWithoutPromotionInput[] | Prisma.PromotionUsageUncheckedCreateWithoutPromotionInput[];
    connectOrCreate?: Prisma.PromotionUsageCreateOrConnectWithoutPromotionInput | Prisma.PromotionUsageCreateOrConnectWithoutPromotionInput[];
    createMany?: Prisma.PromotionUsageCreateManyPromotionInputEnvelope;
    connect?: Prisma.PromotionUsageWhereUniqueInput | Prisma.PromotionUsageWhereUniqueInput[];
};
export type PromotionUsageUpdateManyWithoutPromotionNestedInput = {
    create?: Prisma.XOR<Prisma.PromotionUsageCreateWithoutPromotionInput, Prisma.PromotionUsageUncheckedCreateWithoutPromotionInput> | Prisma.PromotionUsageCreateWithoutPromotionInput[] | Prisma.PromotionUsageUncheckedCreateWithoutPromotionInput[];
    connectOrCreate?: Prisma.PromotionUsageCreateOrConnectWithoutPromotionInput | Prisma.PromotionUsageCreateOrConnectWithoutPromotionInput[];
    upsert?: Prisma.PromotionUsageUpsertWithWhereUniqueWithoutPromotionInput | Prisma.PromotionUsageUpsertWithWhereUniqueWithoutPromotionInput[];
    createMany?: Prisma.PromotionUsageCreateManyPromotionInputEnvelope;
    set?: Prisma.PromotionUsageWhereUniqueInput | Prisma.PromotionUsageWhereUniqueInput[];
    disconnect?: Prisma.PromotionUsageWhereUniqueInput | Prisma.PromotionUsageWhereUniqueInput[];
    delete?: Prisma.PromotionUsageWhereUniqueInput | Prisma.PromotionUsageWhereUniqueInput[];
    connect?: Prisma.PromotionUsageWhereUniqueInput | Prisma.PromotionUsageWhereUniqueInput[];
    update?: Prisma.PromotionUsageUpdateWithWhereUniqueWithoutPromotionInput | Prisma.PromotionUsageUpdateWithWhereUniqueWithoutPromotionInput[];
    updateMany?: Prisma.PromotionUsageUpdateManyWithWhereWithoutPromotionInput | Prisma.PromotionUsageUpdateManyWithWhereWithoutPromotionInput[];
    deleteMany?: Prisma.PromotionUsageScalarWhereInput | Prisma.PromotionUsageScalarWhereInput[];
};
export type PromotionUsageUncheckedUpdateManyWithoutPromotionNestedInput = {
    create?: Prisma.XOR<Prisma.PromotionUsageCreateWithoutPromotionInput, Prisma.PromotionUsageUncheckedCreateWithoutPromotionInput> | Prisma.PromotionUsageCreateWithoutPromotionInput[] | Prisma.PromotionUsageUncheckedCreateWithoutPromotionInput[];
    connectOrCreate?: Prisma.PromotionUsageCreateOrConnectWithoutPromotionInput | Prisma.PromotionUsageCreateOrConnectWithoutPromotionInput[];
    upsert?: Prisma.PromotionUsageUpsertWithWhereUniqueWithoutPromotionInput | Prisma.PromotionUsageUpsertWithWhereUniqueWithoutPromotionInput[];
    createMany?: Prisma.PromotionUsageCreateManyPromotionInputEnvelope;
    set?: Prisma.PromotionUsageWhereUniqueInput | Prisma.PromotionUsageWhereUniqueInput[];
    disconnect?: Prisma.PromotionUsageWhereUniqueInput | Prisma.PromotionUsageWhereUniqueInput[];
    delete?: Prisma.PromotionUsageWhereUniqueInput | Prisma.PromotionUsageWhereUniqueInput[];
    connect?: Prisma.PromotionUsageWhereUniqueInput | Prisma.PromotionUsageWhereUniqueInput[];
    update?: Prisma.PromotionUsageUpdateWithWhereUniqueWithoutPromotionInput | Prisma.PromotionUsageUpdateWithWhereUniqueWithoutPromotionInput[];
    updateMany?: Prisma.PromotionUsageUpdateManyWithWhereWithoutPromotionInput | Prisma.PromotionUsageUpdateManyWithWhereWithoutPromotionInput[];
    deleteMany?: Prisma.PromotionUsageScalarWhereInput | Prisma.PromotionUsageScalarWhereInput[];
};
export type PromotionUsageCreateWithoutCustomerInput = {
    id?: string;
    discountAmount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    createdAt?: Date | string;
    promotion: Prisma.PromotionCreateNestedOneWithoutUsagesInput;
    order: Prisma.OrderCreateNestedOneWithoutPromotionUsagesInput;
};
export type PromotionUsageUncheckedCreateWithoutCustomerInput = {
    id?: string;
    promotionId: string;
    orderId: string;
    discountAmount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    createdAt?: Date | string;
};
export type PromotionUsageCreateOrConnectWithoutCustomerInput = {
    where: Prisma.PromotionUsageWhereUniqueInput;
    create: Prisma.XOR<Prisma.PromotionUsageCreateWithoutCustomerInput, Prisma.PromotionUsageUncheckedCreateWithoutCustomerInput>;
};
export type PromotionUsageCreateManyCustomerInputEnvelope = {
    data: Prisma.PromotionUsageCreateManyCustomerInput | Prisma.PromotionUsageCreateManyCustomerInput[];
    skipDuplicates?: boolean;
};
export type PromotionUsageUpsertWithWhereUniqueWithoutCustomerInput = {
    where: Prisma.PromotionUsageWhereUniqueInput;
    update: Prisma.XOR<Prisma.PromotionUsageUpdateWithoutCustomerInput, Prisma.PromotionUsageUncheckedUpdateWithoutCustomerInput>;
    create: Prisma.XOR<Prisma.PromotionUsageCreateWithoutCustomerInput, Prisma.PromotionUsageUncheckedCreateWithoutCustomerInput>;
};
export type PromotionUsageUpdateWithWhereUniqueWithoutCustomerInput = {
    where: Prisma.PromotionUsageWhereUniqueInput;
    data: Prisma.XOR<Prisma.PromotionUsageUpdateWithoutCustomerInput, Prisma.PromotionUsageUncheckedUpdateWithoutCustomerInput>;
};
export type PromotionUsageUpdateManyWithWhereWithoutCustomerInput = {
    where: Prisma.PromotionUsageScalarWhereInput;
    data: Prisma.XOR<Prisma.PromotionUsageUpdateManyMutationInput, Prisma.PromotionUsageUncheckedUpdateManyWithoutCustomerInput>;
};
export type PromotionUsageScalarWhereInput = {
    AND?: Prisma.PromotionUsageScalarWhereInput | Prisma.PromotionUsageScalarWhereInput[];
    OR?: Prisma.PromotionUsageScalarWhereInput[];
    NOT?: Prisma.PromotionUsageScalarWhereInput | Prisma.PromotionUsageScalarWhereInput[];
    id?: Prisma.StringFilter<"PromotionUsage"> | string;
    promotionId?: Prisma.StringFilter<"PromotionUsage"> | string;
    orderId?: Prisma.StringFilter<"PromotionUsage"> | string;
    customerId?: Prisma.StringNullableFilter<"PromotionUsage"> | string | null;
    discountAmount?: Prisma.DecimalFilter<"PromotionUsage"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    createdAt?: Prisma.DateTimeFilter<"PromotionUsage"> | Date | string;
};
export type PromotionUsageCreateWithoutOrderInput = {
    id?: string;
    discountAmount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    createdAt?: Date | string;
    promotion: Prisma.PromotionCreateNestedOneWithoutUsagesInput;
    customer?: Prisma.UserCreateNestedOneWithoutPromotionUsagesInput;
};
export type PromotionUsageUncheckedCreateWithoutOrderInput = {
    id?: string;
    promotionId: string;
    customerId?: string | null;
    discountAmount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    createdAt?: Date | string;
};
export type PromotionUsageCreateOrConnectWithoutOrderInput = {
    where: Prisma.PromotionUsageWhereUniqueInput;
    create: Prisma.XOR<Prisma.PromotionUsageCreateWithoutOrderInput, Prisma.PromotionUsageUncheckedCreateWithoutOrderInput>;
};
export type PromotionUsageCreateManyOrderInputEnvelope = {
    data: Prisma.PromotionUsageCreateManyOrderInput | Prisma.PromotionUsageCreateManyOrderInput[];
    skipDuplicates?: boolean;
};
export type PromotionUsageUpsertWithWhereUniqueWithoutOrderInput = {
    where: Prisma.PromotionUsageWhereUniqueInput;
    update: Prisma.XOR<Prisma.PromotionUsageUpdateWithoutOrderInput, Prisma.PromotionUsageUncheckedUpdateWithoutOrderInput>;
    create: Prisma.XOR<Prisma.PromotionUsageCreateWithoutOrderInput, Prisma.PromotionUsageUncheckedCreateWithoutOrderInput>;
};
export type PromotionUsageUpdateWithWhereUniqueWithoutOrderInput = {
    where: Prisma.PromotionUsageWhereUniqueInput;
    data: Prisma.XOR<Prisma.PromotionUsageUpdateWithoutOrderInput, Prisma.PromotionUsageUncheckedUpdateWithoutOrderInput>;
};
export type PromotionUsageUpdateManyWithWhereWithoutOrderInput = {
    where: Prisma.PromotionUsageScalarWhereInput;
    data: Prisma.XOR<Prisma.PromotionUsageUpdateManyMutationInput, Prisma.PromotionUsageUncheckedUpdateManyWithoutOrderInput>;
};
export type PromotionUsageCreateWithoutPromotionInput = {
    id?: string;
    discountAmount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    createdAt?: Date | string;
    order: Prisma.OrderCreateNestedOneWithoutPromotionUsagesInput;
    customer?: Prisma.UserCreateNestedOneWithoutPromotionUsagesInput;
};
export type PromotionUsageUncheckedCreateWithoutPromotionInput = {
    id?: string;
    orderId: string;
    customerId?: string | null;
    discountAmount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    createdAt?: Date | string;
};
export type PromotionUsageCreateOrConnectWithoutPromotionInput = {
    where: Prisma.PromotionUsageWhereUniqueInput;
    create: Prisma.XOR<Prisma.PromotionUsageCreateWithoutPromotionInput, Prisma.PromotionUsageUncheckedCreateWithoutPromotionInput>;
};
export type PromotionUsageCreateManyPromotionInputEnvelope = {
    data: Prisma.PromotionUsageCreateManyPromotionInput | Prisma.PromotionUsageCreateManyPromotionInput[];
    skipDuplicates?: boolean;
};
export type PromotionUsageUpsertWithWhereUniqueWithoutPromotionInput = {
    where: Prisma.PromotionUsageWhereUniqueInput;
    update: Prisma.XOR<Prisma.PromotionUsageUpdateWithoutPromotionInput, Prisma.PromotionUsageUncheckedUpdateWithoutPromotionInput>;
    create: Prisma.XOR<Prisma.PromotionUsageCreateWithoutPromotionInput, Prisma.PromotionUsageUncheckedCreateWithoutPromotionInput>;
};
export type PromotionUsageUpdateWithWhereUniqueWithoutPromotionInput = {
    where: Prisma.PromotionUsageWhereUniqueInput;
    data: Prisma.XOR<Prisma.PromotionUsageUpdateWithoutPromotionInput, Prisma.PromotionUsageUncheckedUpdateWithoutPromotionInput>;
};
export type PromotionUsageUpdateManyWithWhereWithoutPromotionInput = {
    where: Prisma.PromotionUsageScalarWhereInput;
    data: Prisma.XOR<Prisma.PromotionUsageUpdateManyMutationInput, Prisma.PromotionUsageUncheckedUpdateManyWithoutPromotionInput>;
};
export type PromotionUsageCreateManyCustomerInput = {
    id?: string;
    promotionId: string;
    orderId: string;
    discountAmount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    createdAt?: Date | string;
};
export type PromotionUsageUpdateWithoutCustomerInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    discountAmount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    promotion?: Prisma.PromotionUpdateOneRequiredWithoutUsagesNestedInput;
    order?: Prisma.OrderUpdateOneRequiredWithoutPromotionUsagesNestedInput;
};
export type PromotionUsageUncheckedUpdateWithoutCustomerInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    promotionId?: Prisma.StringFieldUpdateOperationsInput | string;
    orderId?: Prisma.StringFieldUpdateOperationsInput | string;
    discountAmount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type PromotionUsageUncheckedUpdateManyWithoutCustomerInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    promotionId?: Prisma.StringFieldUpdateOperationsInput | string;
    orderId?: Prisma.StringFieldUpdateOperationsInput | string;
    discountAmount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type PromotionUsageCreateManyOrderInput = {
    id?: string;
    promotionId: string;
    customerId?: string | null;
    discountAmount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    createdAt?: Date | string;
};
export type PromotionUsageUpdateWithoutOrderInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    discountAmount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    promotion?: Prisma.PromotionUpdateOneRequiredWithoutUsagesNestedInput;
    customer?: Prisma.UserUpdateOneWithoutPromotionUsagesNestedInput;
};
export type PromotionUsageUncheckedUpdateWithoutOrderInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    promotionId?: Prisma.StringFieldUpdateOperationsInput | string;
    customerId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    discountAmount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type PromotionUsageUncheckedUpdateManyWithoutOrderInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    promotionId?: Prisma.StringFieldUpdateOperationsInput | string;
    customerId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    discountAmount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type PromotionUsageCreateManyPromotionInput = {
    id?: string;
    orderId: string;
    customerId?: string | null;
    discountAmount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    createdAt?: Date | string;
};
export type PromotionUsageUpdateWithoutPromotionInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    discountAmount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    order?: Prisma.OrderUpdateOneRequiredWithoutPromotionUsagesNestedInput;
    customer?: Prisma.UserUpdateOneWithoutPromotionUsagesNestedInput;
};
export type PromotionUsageUncheckedUpdateWithoutPromotionInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    orderId?: Prisma.StringFieldUpdateOperationsInput | string;
    customerId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    discountAmount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type PromotionUsageUncheckedUpdateManyWithoutPromotionInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    orderId?: Prisma.StringFieldUpdateOperationsInput | string;
    customerId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    discountAmount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type PromotionUsageSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    promotionId?: boolean;
    orderId?: boolean;
    customerId?: boolean;
    discountAmount?: boolean;
    createdAt?: boolean;
    promotion?: boolean | Prisma.PromotionDefaultArgs<ExtArgs>;
    order?: boolean | Prisma.OrderDefaultArgs<ExtArgs>;
    customer?: boolean | Prisma.PromotionUsage$customerArgs<ExtArgs>;
}, ExtArgs["result"]["promotionUsage"]>;
export type PromotionUsageSelectScalar = {
    id?: boolean;
    promotionId?: boolean;
    orderId?: boolean;
    customerId?: boolean;
    discountAmount?: boolean;
    createdAt?: boolean;
};
export type PromotionUsageOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "promotionId" | "orderId" | "customerId" | "discountAmount" | "createdAt", ExtArgs["result"]["promotionUsage"]>;
export type PromotionUsageInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    promotion?: boolean | Prisma.PromotionDefaultArgs<ExtArgs>;
    order?: boolean | Prisma.OrderDefaultArgs<ExtArgs>;
    customer?: boolean | Prisma.PromotionUsage$customerArgs<ExtArgs>;
};
export type $PromotionUsagePayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "PromotionUsage";
    objects: {
        promotion: Prisma.$PromotionPayload<ExtArgs>;
        order: Prisma.$OrderPayload<ExtArgs>;
        customer: Prisma.$UserPayload<ExtArgs> | null;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        promotionId: string;
        orderId: string;
        customerId: string | null;
        discountAmount: runtime.Decimal;
        createdAt: Date;
    }, ExtArgs["result"]["promotionUsage"]>;
    composites: {};
};
export type PromotionUsageGetPayload<S extends boolean | null | undefined | PromotionUsageDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$PromotionUsagePayload, S>;
export type PromotionUsageCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<PromotionUsageFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: PromotionUsageCountAggregateInputType | true;
};
export interface PromotionUsageDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['PromotionUsage'];
        meta: {
            name: 'PromotionUsage';
        };
    };
    findUnique<T extends PromotionUsageFindUniqueArgs>(args: Prisma.SelectSubset<T, PromotionUsageFindUniqueArgs<ExtArgs>>): Prisma.Prisma__PromotionUsageClient<runtime.Types.Result.GetResult<Prisma.$PromotionUsagePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends PromotionUsageFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, PromotionUsageFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__PromotionUsageClient<runtime.Types.Result.GetResult<Prisma.$PromotionUsagePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends PromotionUsageFindFirstArgs>(args?: Prisma.SelectSubset<T, PromotionUsageFindFirstArgs<ExtArgs>>): Prisma.Prisma__PromotionUsageClient<runtime.Types.Result.GetResult<Prisma.$PromotionUsagePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends PromotionUsageFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, PromotionUsageFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__PromotionUsageClient<runtime.Types.Result.GetResult<Prisma.$PromotionUsagePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends PromotionUsageFindManyArgs>(args?: Prisma.SelectSubset<T, PromotionUsageFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$PromotionUsagePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends PromotionUsageCreateArgs>(args: Prisma.SelectSubset<T, PromotionUsageCreateArgs<ExtArgs>>): Prisma.Prisma__PromotionUsageClient<runtime.Types.Result.GetResult<Prisma.$PromotionUsagePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends PromotionUsageCreateManyArgs>(args?: Prisma.SelectSubset<T, PromotionUsageCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    delete<T extends PromotionUsageDeleteArgs>(args: Prisma.SelectSubset<T, PromotionUsageDeleteArgs<ExtArgs>>): Prisma.Prisma__PromotionUsageClient<runtime.Types.Result.GetResult<Prisma.$PromotionUsagePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends PromotionUsageUpdateArgs>(args: Prisma.SelectSubset<T, PromotionUsageUpdateArgs<ExtArgs>>): Prisma.Prisma__PromotionUsageClient<runtime.Types.Result.GetResult<Prisma.$PromotionUsagePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends PromotionUsageDeleteManyArgs>(args?: Prisma.SelectSubset<T, PromotionUsageDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends PromotionUsageUpdateManyArgs>(args: Prisma.SelectSubset<T, PromotionUsageUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    upsert<T extends PromotionUsageUpsertArgs>(args: Prisma.SelectSubset<T, PromotionUsageUpsertArgs<ExtArgs>>): Prisma.Prisma__PromotionUsageClient<runtime.Types.Result.GetResult<Prisma.$PromotionUsagePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends PromotionUsageCountArgs>(args?: Prisma.Subset<T, PromotionUsageCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], PromotionUsageCountAggregateOutputType> : number>;
    aggregate<T extends PromotionUsageAggregateArgs>(args: Prisma.Subset<T, PromotionUsageAggregateArgs>): Prisma.PrismaPromise<GetPromotionUsageAggregateType<T>>;
    groupBy<T extends PromotionUsageGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: PromotionUsageGroupByArgs['orderBy'];
    } : {
        orderBy?: PromotionUsageGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, PromotionUsageGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetPromotionUsageGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: PromotionUsageFieldRefs;
}
export interface Prisma__PromotionUsageClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    promotion<T extends Prisma.PromotionDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.PromotionDefaultArgs<ExtArgs>>): Prisma.Prisma__PromotionClient<runtime.Types.Result.GetResult<Prisma.$PromotionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    order<T extends Prisma.OrderDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.OrderDefaultArgs<ExtArgs>>): Prisma.Prisma__OrderClient<runtime.Types.Result.GetResult<Prisma.$OrderPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    customer<T extends Prisma.PromotionUsage$customerArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.PromotionUsage$customerArgs<ExtArgs>>): Prisma.Prisma__UserClient<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface PromotionUsageFieldRefs {
    readonly id: Prisma.FieldRef<"PromotionUsage", 'String'>;
    readonly promotionId: Prisma.FieldRef<"PromotionUsage", 'String'>;
    readonly orderId: Prisma.FieldRef<"PromotionUsage", 'String'>;
    readonly customerId: Prisma.FieldRef<"PromotionUsage", 'String'>;
    readonly discountAmount: Prisma.FieldRef<"PromotionUsage", 'Decimal'>;
    readonly createdAt: Prisma.FieldRef<"PromotionUsage", 'DateTime'>;
}
export type PromotionUsageFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PromotionUsageSelect<ExtArgs> | null;
    omit?: Prisma.PromotionUsageOmit<ExtArgs> | null;
    include?: Prisma.PromotionUsageInclude<ExtArgs> | null;
    where: Prisma.PromotionUsageWhereUniqueInput;
};
export type PromotionUsageFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PromotionUsageSelect<ExtArgs> | null;
    omit?: Prisma.PromotionUsageOmit<ExtArgs> | null;
    include?: Prisma.PromotionUsageInclude<ExtArgs> | null;
    where: Prisma.PromotionUsageWhereUniqueInput;
};
export type PromotionUsageFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PromotionUsageSelect<ExtArgs> | null;
    omit?: Prisma.PromotionUsageOmit<ExtArgs> | null;
    include?: Prisma.PromotionUsageInclude<ExtArgs> | null;
    where?: Prisma.PromotionUsageWhereInput;
    orderBy?: Prisma.PromotionUsageOrderByWithRelationInput | Prisma.PromotionUsageOrderByWithRelationInput[];
    cursor?: Prisma.PromotionUsageWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.PromotionUsageScalarFieldEnum | Prisma.PromotionUsageScalarFieldEnum[];
};
export type PromotionUsageFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PromotionUsageSelect<ExtArgs> | null;
    omit?: Prisma.PromotionUsageOmit<ExtArgs> | null;
    include?: Prisma.PromotionUsageInclude<ExtArgs> | null;
    where?: Prisma.PromotionUsageWhereInput;
    orderBy?: Prisma.PromotionUsageOrderByWithRelationInput | Prisma.PromotionUsageOrderByWithRelationInput[];
    cursor?: Prisma.PromotionUsageWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.PromotionUsageScalarFieldEnum | Prisma.PromotionUsageScalarFieldEnum[];
};
export type PromotionUsageFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PromotionUsageSelect<ExtArgs> | null;
    omit?: Prisma.PromotionUsageOmit<ExtArgs> | null;
    include?: Prisma.PromotionUsageInclude<ExtArgs> | null;
    where?: Prisma.PromotionUsageWhereInput;
    orderBy?: Prisma.PromotionUsageOrderByWithRelationInput | Prisma.PromotionUsageOrderByWithRelationInput[];
    cursor?: Prisma.PromotionUsageWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.PromotionUsageScalarFieldEnum | Prisma.PromotionUsageScalarFieldEnum[];
};
export type PromotionUsageCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PromotionUsageSelect<ExtArgs> | null;
    omit?: Prisma.PromotionUsageOmit<ExtArgs> | null;
    include?: Prisma.PromotionUsageInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.PromotionUsageCreateInput, Prisma.PromotionUsageUncheckedCreateInput>;
};
export type PromotionUsageCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.PromotionUsageCreateManyInput | Prisma.PromotionUsageCreateManyInput[];
    skipDuplicates?: boolean;
};
export type PromotionUsageUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PromotionUsageSelect<ExtArgs> | null;
    omit?: Prisma.PromotionUsageOmit<ExtArgs> | null;
    include?: Prisma.PromotionUsageInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.PromotionUsageUpdateInput, Prisma.PromotionUsageUncheckedUpdateInput>;
    where: Prisma.PromotionUsageWhereUniqueInput;
};
export type PromotionUsageUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.PromotionUsageUpdateManyMutationInput, Prisma.PromotionUsageUncheckedUpdateManyInput>;
    where?: Prisma.PromotionUsageWhereInput;
    limit?: number;
};
export type PromotionUsageUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PromotionUsageSelect<ExtArgs> | null;
    omit?: Prisma.PromotionUsageOmit<ExtArgs> | null;
    include?: Prisma.PromotionUsageInclude<ExtArgs> | null;
    where: Prisma.PromotionUsageWhereUniqueInput;
    create: Prisma.XOR<Prisma.PromotionUsageCreateInput, Prisma.PromotionUsageUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.PromotionUsageUpdateInput, Prisma.PromotionUsageUncheckedUpdateInput>;
};
export type PromotionUsageDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PromotionUsageSelect<ExtArgs> | null;
    omit?: Prisma.PromotionUsageOmit<ExtArgs> | null;
    include?: Prisma.PromotionUsageInclude<ExtArgs> | null;
    where: Prisma.PromotionUsageWhereUniqueInput;
};
export type PromotionUsageDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.PromotionUsageWhereInput;
    limit?: number;
};
export type PromotionUsage$customerArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.UserSelect<ExtArgs> | null;
    omit?: Prisma.UserOmit<ExtArgs> | null;
    include?: Prisma.UserInclude<ExtArgs> | null;
    where?: Prisma.UserWhereInput;
};
export type PromotionUsageDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PromotionUsageSelect<ExtArgs> | null;
    omit?: Prisma.PromotionUsageOmit<ExtArgs> | null;
    include?: Prisma.PromotionUsageInclude<ExtArgs> | null;
};
