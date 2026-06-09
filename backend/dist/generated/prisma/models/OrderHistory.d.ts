import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type OrderHistoryModel = runtime.Types.Result.DefaultSelection<Prisma.$OrderHistoryPayload>;
export type AggregateOrderHistory = {
    _count: OrderHistoryCountAggregateOutputType | null;
    _min: OrderHistoryMinAggregateOutputType | null;
    _max: OrderHistoryMaxAggregateOutputType | null;
};
export type OrderHistoryMinAggregateOutputType = {
    id: string | null;
    orderId: string | null;
    actorId: string | null;
    action: string | null;
    oldStatus: string | null;
    newStatus: string | null;
    note: string | null;
    createdAt: Date | null;
};
export type OrderHistoryMaxAggregateOutputType = {
    id: string | null;
    orderId: string | null;
    actorId: string | null;
    action: string | null;
    oldStatus: string | null;
    newStatus: string | null;
    note: string | null;
    createdAt: Date | null;
};
export type OrderHistoryCountAggregateOutputType = {
    id: number;
    orderId: number;
    actorId: number;
    action: number;
    oldStatus: number;
    newStatus: number;
    note: number;
    createdAt: number;
    _all: number;
};
export type OrderHistoryMinAggregateInputType = {
    id?: true;
    orderId?: true;
    actorId?: true;
    action?: true;
    oldStatus?: true;
    newStatus?: true;
    note?: true;
    createdAt?: true;
};
export type OrderHistoryMaxAggregateInputType = {
    id?: true;
    orderId?: true;
    actorId?: true;
    action?: true;
    oldStatus?: true;
    newStatus?: true;
    note?: true;
    createdAt?: true;
};
export type OrderHistoryCountAggregateInputType = {
    id?: true;
    orderId?: true;
    actorId?: true;
    action?: true;
    oldStatus?: true;
    newStatus?: true;
    note?: true;
    createdAt?: true;
    _all?: true;
};
export type OrderHistoryAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.OrderHistoryWhereInput;
    orderBy?: Prisma.OrderHistoryOrderByWithRelationInput | Prisma.OrderHistoryOrderByWithRelationInput[];
    cursor?: Prisma.OrderHistoryWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | OrderHistoryCountAggregateInputType;
    _min?: OrderHistoryMinAggregateInputType;
    _max?: OrderHistoryMaxAggregateInputType;
};
export type GetOrderHistoryAggregateType<T extends OrderHistoryAggregateArgs> = {
    [P in keyof T & keyof AggregateOrderHistory]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateOrderHistory[P]> : Prisma.GetScalarType<T[P], AggregateOrderHistory[P]>;
};
export type OrderHistoryGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.OrderHistoryWhereInput;
    orderBy?: Prisma.OrderHistoryOrderByWithAggregationInput | Prisma.OrderHistoryOrderByWithAggregationInput[];
    by: Prisma.OrderHistoryScalarFieldEnum[] | Prisma.OrderHistoryScalarFieldEnum;
    having?: Prisma.OrderHistoryScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: OrderHistoryCountAggregateInputType | true;
    _min?: OrderHistoryMinAggregateInputType;
    _max?: OrderHistoryMaxAggregateInputType;
};
export type OrderHistoryGroupByOutputType = {
    id: string;
    orderId: string;
    actorId: string | null;
    action: string;
    oldStatus: string | null;
    newStatus: string | null;
    note: string | null;
    createdAt: Date;
    _count: OrderHistoryCountAggregateOutputType | null;
    _min: OrderHistoryMinAggregateOutputType | null;
    _max: OrderHistoryMaxAggregateOutputType | null;
};
export type GetOrderHistoryGroupByPayload<T extends OrderHistoryGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<OrderHistoryGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof OrderHistoryGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], OrderHistoryGroupByOutputType[P]> : Prisma.GetScalarType<T[P], OrderHistoryGroupByOutputType[P]>;
}>>;
export type OrderHistoryWhereInput = {
    AND?: Prisma.OrderHistoryWhereInput | Prisma.OrderHistoryWhereInput[];
    OR?: Prisma.OrderHistoryWhereInput[];
    NOT?: Prisma.OrderHistoryWhereInput | Prisma.OrderHistoryWhereInput[];
    id?: Prisma.StringFilter<"OrderHistory"> | string;
    orderId?: Prisma.StringFilter<"OrderHistory"> | string;
    actorId?: Prisma.StringNullableFilter<"OrderHistory"> | string | null;
    action?: Prisma.StringFilter<"OrderHistory"> | string;
    oldStatus?: Prisma.StringNullableFilter<"OrderHistory"> | string | null;
    newStatus?: Prisma.StringNullableFilter<"OrderHistory"> | string | null;
    note?: Prisma.StringNullableFilter<"OrderHistory"> | string | null;
    createdAt?: Prisma.DateTimeFilter<"OrderHistory"> | Date | string;
    order?: Prisma.XOR<Prisma.OrderScalarRelationFilter, Prisma.OrderWhereInput>;
};
export type OrderHistoryOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    orderId?: Prisma.SortOrder;
    actorId?: Prisma.SortOrderInput | Prisma.SortOrder;
    action?: Prisma.SortOrder;
    oldStatus?: Prisma.SortOrderInput | Prisma.SortOrder;
    newStatus?: Prisma.SortOrderInput | Prisma.SortOrder;
    note?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    order?: Prisma.OrderOrderByWithRelationInput;
    _relevance?: Prisma.OrderHistoryOrderByRelevanceInput;
};
export type OrderHistoryWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    AND?: Prisma.OrderHistoryWhereInput | Prisma.OrderHistoryWhereInput[];
    OR?: Prisma.OrderHistoryWhereInput[];
    NOT?: Prisma.OrderHistoryWhereInput | Prisma.OrderHistoryWhereInput[];
    orderId?: Prisma.StringFilter<"OrderHistory"> | string;
    actorId?: Prisma.StringNullableFilter<"OrderHistory"> | string | null;
    action?: Prisma.StringFilter<"OrderHistory"> | string;
    oldStatus?: Prisma.StringNullableFilter<"OrderHistory"> | string | null;
    newStatus?: Prisma.StringNullableFilter<"OrderHistory"> | string | null;
    note?: Prisma.StringNullableFilter<"OrderHistory"> | string | null;
    createdAt?: Prisma.DateTimeFilter<"OrderHistory"> | Date | string;
    order?: Prisma.XOR<Prisma.OrderScalarRelationFilter, Prisma.OrderWhereInput>;
}, "id">;
export type OrderHistoryOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    orderId?: Prisma.SortOrder;
    actorId?: Prisma.SortOrderInput | Prisma.SortOrder;
    action?: Prisma.SortOrder;
    oldStatus?: Prisma.SortOrderInput | Prisma.SortOrder;
    newStatus?: Prisma.SortOrderInput | Prisma.SortOrder;
    note?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    _count?: Prisma.OrderHistoryCountOrderByAggregateInput;
    _max?: Prisma.OrderHistoryMaxOrderByAggregateInput;
    _min?: Prisma.OrderHistoryMinOrderByAggregateInput;
};
export type OrderHistoryScalarWhereWithAggregatesInput = {
    AND?: Prisma.OrderHistoryScalarWhereWithAggregatesInput | Prisma.OrderHistoryScalarWhereWithAggregatesInput[];
    OR?: Prisma.OrderHistoryScalarWhereWithAggregatesInput[];
    NOT?: Prisma.OrderHistoryScalarWhereWithAggregatesInput | Prisma.OrderHistoryScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"OrderHistory"> | string;
    orderId?: Prisma.StringWithAggregatesFilter<"OrderHistory"> | string;
    actorId?: Prisma.StringNullableWithAggregatesFilter<"OrderHistory"> | string | null;
    action?: Prisma.StringWithAggregatesFilter<"OrderHistory"> | string;
    oldStatus?: Prisma.StringNullableWithAggregatesFilter<"OrderHistory"> | string | null;
    newStatus?: Prisma.StringNullableWithAggregatesFilter<"OrderHistory"> | string | null;
    note?: Prisma.StringNullableWithAggregatesFilter<"OrderHistory"> | string | null;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"OrderHistory"> | Date | string;
};
export type OrderHistoryCreateInput = {
    id?: string;
    actorId?: string | null;
    action: string;
    oldStatus?: string | null;
    newStatus?: string | null;
    note?: string | null;
    createdAt?: Date | string;
    order: Prisma.OrderCreateNestedOneWithoutHistoriesInput;
};
export type OrderHistoryUncheckedCreateInput = {
    id?: string;
    orderId: string;
    actorId?: string | null;
    action: string;
    oldStatus?: string | null;
    newStatus?: string | null;
    note?: string | null;
    createdAt?: Date | string;
};
export type OrderHistoryUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    actorId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    action?: Prisma.StringFieldUpdateOperationsInput | string;
    oldStatus?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    newStatus?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    note?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    order?: Prisma.OrderUpdateOneRequiredWithoutHistoriesNestedInput;
};
export type OrderHistoryUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    orderId?: Prisma.StringFieldUpdateOperationsInput | string;
    actorId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    action?: Prisma.StringFieldUpdateOperationsInput | string;
    oldStatus?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    newStatus?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    note?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type OrderHistoryCreateManyInput = {
    id?: string;
    orderId: string;
    actorId?: string | null;
    action: string;
    oldStatus?: string | null;
    newStatus?: string | null;
    note?: string | null;
    createdAt?: Date | string;
};
export type OrderHistoryUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    actorId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    action?: Prisma.StringFieldUpdateOperationsInput | string;
    oldStatus?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    newStatus?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    note?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type OrderHistoryUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    orderId?: Prisma.StringFieldUpdateOperationsInput | string;
    actorId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    action?: Prisma.StringFieldUpdateOperationsInput | string;
    oldStatus?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    newStatus?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    note?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type OrderHistoryListRelationFilter = {
    every?: Prisma.OrderHistoryWhereInput;
    some?: Prisma.OrderHistoryWhereInput;
    none?: Prisma.OrderHistoryWhereInput;
};
export type OrderHistoryOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type OrderHistoryOrderByRelevanceInput = {
    fields: Prisma.OrderHistoryOrderByRelevanceFieldEnum | Prisma.OrderHistoryOrderByRelevanceFieldEnum[];
    sort: Prisma.SortOrder;
    search: string;
};
export type OrderHistoryCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    orderId?: Prisma.SortOrder;
    actorId?: Prisma.SortOrder;
    action?: Prisma.SortOrder;
    oldStatus?: Prisma.SortOrder;
    newStatus?: Prisma.SortOrder;
    note?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
};
export type OrderHistoryMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    orderId?: Prisma.SortOrder;
    actorId?: Prisma.SortOrder;
    action?: Prisma.SortOrder;
    oldStatus?: Prisma.SortOrder;
    newStatus?: Prisma.SortOrder;
    note?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
};
export type OrderHistoryMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    orderId?: Prisma.SortOrder;
    actorId?: Prisma.SortOrder;
    action?: Prisma.SortOrder;
    oldStatus?: Prisma.SortOrder;
    newStatus?: Prisma.SortOrder;
    note?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
};
export type OrderHistoryCreateNestedManyWithoutOrderInput = {
    create?: Prisma.XOR<Prisma.OrderHistoryCreateWithoutOrderInput, Prisma.OrderHistoryUncheckedCreateWithoutOrderInput> | Prisma.OrderHistoryCreateWithoutOrderInput[] | Prisma.OrderHistoryUncheckedCreateWithoutOrderInput[];
    connectOrCreate?: Prisma.OrderHistoryCreateOrConnectWithoutOrderInput | Prisma.OrderHistoryCreateOrConnectWithoutOrderInput[];
    createMany?: Prisma.OrderHistoryCreateManyOrderInputEnvelope;
    connect?: Prisma.OrderHistoryWhereUniqueInput | Prisma.OrderHistoryWhereUniqueInput[];
};
export type OrderHistoryUncheckedCreateNestedManyWithoutOrderInput = {
    create?: Prisma.XOR<Prisma.OrderHistoryCreateWithoutOrderInput, Prisma.OrderHistoryUncheckedCreateWithoutOrderInput> | Prisma.OrderHistoryCreateWithoutOrderInput[] | Prisma.OrderHistoryUncheckedCreateWithoutOrderInput[];
    connectOrCreate?: Prisma.OrderHistoryCreateOrConnectWithoutOrderInput | Prisma.OrderHistoryCreateOrConnectWithoutOrderInput[];
    createMany?: Prisma.OrderHistoryCreateManyOrderInputEnvelope;
    connect?: Prisma.OrderHistoryWhereUniqueInput | Prisma.OrderHistoryWhereUniqueInput[];
};
export type OrderHistoryUpdateManyWithoutOrderNestedInput = {
    create?: Prisma.XOR<Prisma.OrderHistoryCreateWithoutOrderInput, Prisma.OrderHistoryUncheckedCreateWithoutOrderInput> | Prisma.OrderHistoryCreateWithoutOrderInput[] | Prisma.OrderHistoryUncheckedCreateWithoutOrderInput[];
    connectOrCreate?: Prisma.OrderHistoryCreateOrConnectWithoutOrderInput | Prisma.OrderHistoryCreateOrConnectWithoutOrderInput[];
    upsert?: Prisma.OrderHistoryUpsertWithWhereUniqueWithoutOrderInput | Prisma.OrderHistoryUpsertWithWhereUniqueWithoutOrderInput[];
    createMany?: Prisma.OrderHistoryCreateManyOrderInputEnvelope;
    set?: Prisma.OrderHistoryWhereUniqueInput | Prisma.OrderHistoryWhereUniqueInput[];
    disconnect?: Prisma.OrderHistoryWhereUniqueInput | Prisma.OrderHistoryWhereUniqueInput[];
    delete?: Prisma.OrderHistoryWhereUniqueInput | Prisma.OrderHistoryWhereUniqueInput[];
    connect?: Prisma.OrderHistoryWhereUniqueInput | Prisma.OrderHistoryWhereUniqueInput[];
    update?: Prisma.OrderHistoryUpdateWithWhereUniqueWithoutOrderInput | Prisma.OrderHistoryUpdateWithWhereUniqueWithoutOrderInput[];
    updateMany?: Prisma.OrderHistoryUpdateManyWithWhereWithoutOrderInput | Prisma.OrderHistoryUpdateManyWithWhereWithoutOrderInput[];
    deleteMany?: Prisma.OrderHistoryScalarWhereInput | Prisma.OrderHistoryScalarWhereInput[];
};
export type OrderHistoryUncheckedUpdateManyWithoutOrderNestedInput = {
    create?: Prisma.XOR<Prisma.OrderHistoryCreateWithoutOrderInput, Prisma.OrderHistoryUncheckedCreateWithoutOrderInput> | Prisma.OrderHistoryCreateWithoutOrderInput[] | Prisma.OrderHistoryUncheckedCreateWithoutOrderInput[];
    connectOrCreate?: Prisma.OrderHistoryCreateOrConnectWithoutOrderInput | Prisma.OrderHistoryCreateOrConnectWithoutOrderInput[];
    upsert?: Prisma.OrderHistoryUpsertWithWhereUniqueWithoutOrderInput | Prisma.OrderHistoryUpsertWithWhereUniqueWithoutOrderInput[];
    createMany?: Prisma.OrderHistoryCreateManyOrderInputEnvelope;
    set?: Prisma.OrderHistoryWhereUniqueInput | Prisma.OrderHistoryWhereUniqueInput[];
    disconnect?: Prisma.OrderHistoryWhereUniqueInput | Prisma.OrderHistoryWhereUniqueInput[];
    delete?: Prisma.OrderHistoryWhereUniqueInput | Prisma.OrderHistoryWhereUniqueInput[];
    connect?: Prisma.OrderHistoryWhereUniqueInput | Prisma.OrderHistoryWhereUniqueInput[];
    update?: Prisma.OrderHistoryUpdateWithWhereUniqueWithoutOrderInput | Prisma.OrderHistoryUpdateWithWhereUniqueWithoutOrderInput[];
    updateMany?: Prisma.OrderHistoryUpdateManyWithWhereWithoutOrderInput | Prisma.OrderHistoryUpdateManyWithWhereWithoutOrderInput[];
    deleteMany?: Prisma.OrderHistoryScalarWhereInput | Prisma.OrderHistoryScalarWhereInput[];
};
export type OrderHistoryCreateWithoutOrderInput = {
    id?: string;
    actorId?: string | null;
    action: string;
    oldStatus?: string | null;
    newStatus?: string | null;
    note?: string | null;
    createdAt?: Date | string;
};
export type OrderHistoryUncheckedCreateWithoutOrderInput = {
    id?: string;
    actorId?: string | null;
    action: string;
    oldStatus?: string | null;
    newStatus?: string | null;
    note?: string | null;
    createdAt?: Date | string;
};
export type OrderHistoryCreateOrConnectWithoutOrderInput = {
    where: Prisma.OrderHistoryWhereUniqueInput;
    create: Prisma.XOR<Prisma.OrderHistoryCreateWithoutOrderInput, Prisma.OrderHistoryUncheckedCreateWithoutOrderInput>;
};
export type OrderHistoryCreateManyOrderInputEnvelope = {
    data: Prisma.OrderHistoryCreateManyOrderInput | Prisma.OrderHistoryCreateManyOrderInput[];
    skipDuplicates?: boolean;
};
export type OrderHistoryUpsertWithWhereUniqueWithoutOrderInput = {
    where: Prisma.OrderHistoryWhereUniqueInput;
    update: Prisma.XOR<Prisma.OrderHistoryUpdateWithoutOrderInput, Prisma.OrderHistoryUncheckedUpdateWithoutOrderInput>;
    create: Prisma.XOR<Prisma.OrderHistoryCreateWithoutOrderInput, Prisma.OrderHistoryUncheckedCreateWithoutOrderInput>;
};
export type OrderHistoryUpdateWithWhereUniqueWithoutOrderInput = {
    where: Prisma.OrderHistoryWhereUniqueInput;
    data: Prisma.XOR<Prisma.OrderHistoryUpdateWithoutOrderInput, Prisma.OrderHistoryUncheckedUpdateWithoutOrderInput>;
};
export type OrderHistoryUpdateManyWithWhereWithoutOrderInput = {
    where: Prisma.OrderHistoryScalarWhereInput;
    data: Prisma.XOR<Prisma.OrderHistoryUpdateManyMutationInput, Prisma.OrderHistoryUncheckedUpdateManyWithoutOrderInput>;
};
export type OrderHistoryScalarWhereInput = {
    AND?: Prisma.OrderHistoryScalarWhereInput | Prisma.OrderHistoryScalarWhereInput[];
    OR?: Prisma.OrderHistoryScalarWhereInput[];
    NOT?: Prisma.OrderHistoryScalarWhereInput | Prisma.OrderHistoryScalarWhereInput[];
    id?: Prisma.StringFilter<"OrderHistory"> | string;
    orderId?: Prisma.StringFilter<"OrderHistory"> | string;
    actorId?: Prisma.StringNullableFilter<"OrderHistory"> | string | null;
    action?: Prisma.StringFilter<"OrderHistory"> | string;
    oldStatus?: Prisma.StringNullableFilter<"OrderHistory"> | string | null;
    newStatus?: Prisma.StringNullableFilter<"OrderHistory"> | string | null;
    note?: Prisma.StringNullableFilter<"OrderHistory"> | string | null;
    createdAt?: Prisma.DateTimeFilter<"OrderHistory"> | Date | string;
};
export type OrderHistoryCreateManyOrderInput = {
    id?: string;
    actorId?: string | null;
    action: string;
    oldStatus?: string | null;
    newStatus?: string | null;
    note?: string | null;
    createdAt?: Date | string;
};
export type OrderHistoryUpdateWithoutOrderInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    actorId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    action?: Prisma.StringFieldUpdateOperationsInput | string;
    oldStatus?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    newStatus?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    note?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type OrderHistoryUncheckedUpdateWithoutOrderInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    actorId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    action?: Prisma.StringFieldUpdateOperationsInput | string;
    oldStatus?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    newStatus?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    note?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type OrderHistoryUncheckedUpdateManyWithoutOrderInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    actorId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    action?: Prisma.StringFieldUpdateOperationsInput | string;
    oldStatus?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    newStatus?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    note?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type OrderHistorySelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    orderId?: boolean;
    actorId?: boolean;
    action?: boolean;
    oldStatus?: boolean;
    newStatus?: boolean;
    note?: boolean;
    createdAt?: boolean;
    order?: boolean | Prisma.OrderDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["orderHistory"]>;
export type OrderHistorySelectScalar = {
    id?: boolean;
    orderId?: boolean;
    actorId?: boolean;
    action?: boolean;
    oldStatus?: boolean;
    newStatus?: boolean;
    note?: boolean;
    createdAt?: boolean;
};
export type OrderHistoryOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "orderId" | "actorId" | "action" | "oldStatus" | "newStatus" | "note" | "createdAt", ExtArgs["result"]["orderHistory"]>;
export type OrderHistoryInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    order?: boolean | Prisma.OrderDefaultArgs<ExtArgs>;
};
export type $OrderHistoryPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "OrderHistory";
    objects: {
        order: Prisma.$OrderPayload<ExtArgs>;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        orderId: string;
        actorId: string | null;
        action: string;
        oldStatus: string | null;
        newStatus: string | null;
        note: string | null;
        createdAt: Date;
    }, ExtArgs["result"]["orderHistory"]>;
    composites: {};
};
export type OrderHistoryGetPayload<S extends boolean | null | undefined | OrderHistoryDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$OrderHistoryPayload, S>;
export type OrderHistoryCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<OrderHistoryFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: OrderHistoryCountAggregateInputType | true;
};
export interface OrderHistoryDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['OrderHistory'];
        meta: {
            name: 'OrderHistory';
        };
    };
    findUnique<T extends OrderHistoryFindUniqueArgs>(args: Prisma.SelectSubset<T, OrderHistoryFindUniqueArgs<ExtArgs>>): Prisma.Prisma__OrderHistoryClient<runtime.Types.Result.GetResult<Prisma.$OrderHistoryPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends OrderHistoryFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, OrderHistoryFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__OrderHistoryClient<runtime.Types.Result.GetResult<Prisma.$OrderHistoryPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends OrderHistoryFindFirstArgs>(args?: Prisma.SelectSubset<T, OrderHistoryFindFirstArgs<ExtArgs>>): Prisma.Prisma__OrderHistoryClient<runtime.Types.Result.GetResult<Prisma.$OrderHistoryPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends OrderHistoryFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, OrderHistoryFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__OrderHistoryClient<runtime.Types.Result.GetResult<Prisma.$OrderHistoryPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends OrderHistoryFindManyArgs>(args?: Prisma.SelectSubset<T, OrderHistoryFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$OrderHistoryPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends OrderHistoryCreateArgs>(args: Prisma.SelectSubset<T, OrderHistoryCreateArgs<ExtArgs>>): Prisma.Prisma__OrderHistoryClient<runtime.Types.Result.GetResult<Prisma.$OrderHistoryPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends OrderHistoryCreateManyArgs>(args?: Prisma.SelectSubset<T, OrderHistoryCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    delete<T extends OrderHistoryDeleteArgs>(args: Prisma.SelectSubset<T, OrderHistoryDeleteArgs<ExtArgs>>): Prisma.Prisma__OrderHistoryClient<runtime.Types.Result.GetResult<Prisma.$OrderHistoryPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends OrderHistoryUpdateArgs>(args: Prisma.SelectSubset<T, OrderHistoryUpdateArgs<ExtArgs>>): Prisma.Prisma__OrderHistoryClient<runtime.Types.Result.GetResult<Prisma.$OrderHistoryPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends OrderHistoryDeleteManyArgs>(args?: Prisma.SelectSubset<T, OrderHistoryDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends OrderHistoryUpdateManyArgs>(args: Prisma.SelectSubset<T, OrderHistoryUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    upsert<T extends OrderHistoryUpsertArgs>(args: Prisma.SelectSubset<T, OrderHistoryUpsertArgs<ExtArgs>>): Prisma.Prisma__OrderHistoryClient<runtime.Types.Result.GetResult<Prisma.$OrderHistoryPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends OrderHistoryCountArgs>(args?: Prisma.Subset<T, OrderHistoryCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], OrderHistoryCountAggregateOutputType> : number>;
    aggregate<T extends OrderHistoryAggregateArgs>(args: Prisma.Subset<T, OrderHistoryAggregateArgs>): Prisma.PrismaPromise<GetOrderHistoryAggregateType<T>>;
    groupBy<T extends OrderHistoryGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: OrderHistoryGroupByArgs['orderBy'];
    } : {
        orderBy?: OrderHistoryGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, OrderHistoryGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetOrderHistoryGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: OrderHistoryFieldRefs;
}
export interface Prisma__OrderHistoryClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    order<T extends Prisma.OrderDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.OrderDefaultArgs<ExtArgs>>): Prisma.Prisma__OrderClient<runtime.Types.Result.GetResult<Prisma.$OrderPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface OrderHistoryFieldRefs {
    readonly id: Prisma.FieldRef<"OrderHistory", 'String'>;
    readonly orderId: Prisma.FieldRef<"OrderHistory", 'String'>;
    readonly actorId: Prisma.FieldRef<"OrderHistory", 'String'>;
    readonly action: Prisma.FieldRef<"OrderHistory", 'String'>;
    readonly oldStatus: Prisma.FieldRef<"OrderHistory", 'String'>;
    readonly newStatus: Prisma.FieldRef<"OrderHistory", 'String'>;
    readonly note: Prisma.FieldRef<"OrderHistory", 'String'>;
    readonly createdAt: Prisma.FieldRef<"OrderHistory", 'DateTime'>;
}
export type OrderHistoryFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.OrderHistorySelect<ExtArgs> | null;
    omit?: Prisma.OrderHistoryOmit<ExtArgs> | null;
    include?: Prisma.OrderHistoryInclude<ExtArgs> | null;
    where: Prisma.OrderHistoryWhereUniqueInput;
};
export type OrderHistoryFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.OrderHistorySelect<ExtArgs> | null;
    omit?: Prisma.OrderHistoryOmit<ExtArgs> | null;
    include?: Prisma.OrderHistoryInclude<ExtArgs> | null;
    where: Prisma.OrderHistoryWhereUniqueInput;
};
export type OrderHistoryFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.OrderHistorySelect<ExtArgs> | null;
    omit?: Prisma.OrderHistoryOmit<ExtArgs> | null;
    include?: Prisma.OrderHistoryInclude<ExtArgs> | null;
    where?: Prisma.OrderHistoryWhereInput;
    orderBy?: Prisma.OrderHistoryOrderByWithRelationInput | Prisma.OrderHistoryOrderByWithRelationInput[];
    cursor?: Prisma.OrderHistoryWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.OrderHistoryScalarFieldEnum | Prisma.OrderHistoryScalarFieldEnum[];
};
export type OrderHistoryFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.OrderHistorySelect<ExtArgs> | null;
    omit?: Prisma.OrderHistoryOmit<ExtArgs> | null;
    include?: Prisma.OrderHistoryInclude<ExtArgs> | null;
    where?: Prisma.OrderHistoryWhereInput;
    orderBy?: Prisma.OrderHistoryOrderByWithRelationInput | Prisma.OrderHistoryOrderByWithRelationInput[];
    cursor?: Prisma.OrderHistoryWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.OrderHistoryScalarFieldEnum | Prisma.OrderHistoryScalarFieldEnum[];
};
export type OrderHistoryFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.OrderHistorySelect<ExtArgs> | null;
    omit?: Prisma.OrderHistoryOmit<ExtArgs> | null;
    include?: Prisma.OrderHistoryInclude<ExtArgs> | null;
    where?: Prisma.OrderHistoryWhereInput;
    orderBy?: Prisma.OrderHistoryOrderByWithRelationInput | Prisma.OrderHistoryOrderByWithRelationInput[];
    cursor?: Prisma.OrderHistoryWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.OrderHistoryScalarFieldEnum | Prisma.OrderHistoryScalarFieldEnum[];
};
export type OrderHistoryCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.OrderHistorySelect<ExtArgs> | null;
    omit?: Prisma.OrderHistoryOmit<ExtArgs> | null;
    include?: Prisma.OrderHistoryInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.OrderHistoryCreateInput, Prisma.OrderHistoryUncheckedCreateInput>;
};
export type OrderHistoryCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.OrderHistoryCreateManyInput | Prisma.OrderHistoryCreateManyInput[];
    skipDuplicates?: boolean;
};
export type OrderHistoryUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.OrderHistorySelect<ExtArgs> | null;
    omit?: Prisma.OrderHistoryOmit<ExtArgs> | null;
    include?: Prisma.OrderHistoryInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.OrderHistoryUpdateInput, Prisma.OrderHistoryUncheckedUpdateInput>;
    where: Prisma.OrderHistoryWhereUniqueInput;
};
export type OrderHistoryUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.OrderHistoryUpdateManyMutationInput, Prisma.OrderHistoryUncheckedUpdateManyInput>;
    where?: Prisma.OrderHistoryWhereInput;
    limit?: number;
};
export type OrderHistoryUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.OrderHistorySelect<ExtArgs> | null;
    omit?: Prisma.OrderHistoryOmit<ExtArgs> | null;
    include?: Prisma.OrderHistoryInclude<ExtArgs> | null;
    where: Prisma.OrderHistoryWhereUniqueInput;
    create: Prisma.XOR<Prisma.OrderHistoryCreateInput, Prisma.OrderHistoryUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.OrderHistoryUpdateInput, Prisma.OrderHistoryUncheckedUpdateInput>;
};
export type OrderHistoryDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.OrderHistorySelect<ExtArgs> | null;
    omit?: Prisma.OrderHistoryOmit<ExtArgs> | null;
    include?: Prisma.OrderHistoryInclude<ExtArgs> | null;
    where: Prisma.OrderHistoryWhereUniqueInput;
};
export type OrderHistoryDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.OrderHistoryWhereInput;
    limit?: number;
};
export type OrderHistoryDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.OrderHistorySelect<ExtArgs> | null;
    omit?: Prisma.OrderHistoryOmit<ExtArgs> | null;
    include?: Prisma.OrderHistoryInclude<ExtArgs> | null;
};
