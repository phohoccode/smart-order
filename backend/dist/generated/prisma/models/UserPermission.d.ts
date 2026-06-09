import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type UserPermissionModel = runtime.Types.Result.DefaultSelection<Prisma.$UserPermissionPayload>;
export type AggregateUserPermission = {
    _count: UserPermissionCountAggregateOutputType | null;
    _min: UserPermissionMinAggregateOutputType | null;
    _max: UserPermissionMaxAggregateOutputType | null;
};
export type UserPermissionMinAggregateOutputType = {
    id: string | null;
    userId: string | null;
    permissionId: string | null;
    createdAt: Date | null;
};
export type UserPermissionMaxAggregateOutputType = {
    id: string | null;
    userId: string | null;
    permissionId: string | null;
    createdAt: Date | null;
};
export type UserPermissionCountAggregateOutputType = {
    id: number;
    userId: number;
    permissionId: number;
    createdAt: number;
    _all: number;
};
export type UserPermissionMinAggregateInputType = {
    id?: true;
    userId?: true;
    permissionId?: true;
    createdAt?: true;
};
export type UserPermissionMaxAggregateInputType = {
    id?: true;
    userId?: true;
    permissionId?: true;
    createdAt?: true;
};
export type UserPermissionCountAggregateInputType = {
    id?: true;
    userId?: true;
    permissionId?: true;
    createdAt?: true;
    _all?: true;
};
export type UserPermissionAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.UserPermissionWhereInput;
    orderBy?: Prisma.UserPermissionOrderByWithRelationInput | Prisma.UserPermissionOrderByWithRelationInput[];
    cursor?: Prisma.UserPermissionWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | UserPermissionCountAggregateInputType;
    _min?: UserPermissionMinAggregateInputType;
    _max?: UserPermissionMaxAggregateInputType;
};
export type GetUserPermissionAggregateType<T extends UserPermissionAggregateArgs> = {
    [P in keyof T & keyof AggregateUserPermission]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateUserPermission[P]> : Prisma.GetScalarType<T[P], AggregateUserPermission[P]>;
};
export type UserPermissionGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.UserPermissionWhereInput;
    orderBy?: Prisma.UserPermissionOrderByWithAggregationInput | Prisma.UserPermissionOrderByWithAggregationInput[];
    by: Prisma.UserPermissionScalarFieldEnum[] | Prisma.UserPermissionScalarFieldEnum;
    having?: Prisma.UserPermissionScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: UserPermissionCountAggregateInputType | true;
    _min?: UserPermissionMinAggregateInputType;
    _max?: UserPermissionMaxAggregateInputType;
};
export type UserPermissionGroupByOutputType = {
    id: string;
    userId: string;
    permissionId: string;
    createdAt: Date;
    _count: UserPermissionCountAggregateOutputType | null;
    _min: UserPermissionMinAggregateOutputType | null;
    _max: UserPermissionMaxAggregateOutputType | null;
};
export type GetUserPermissionGroupByPayload<T extends UserPermissionGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<UserPermissionGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof UserPermissionGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], UserPermissionGroupByOutputType[P]> : Prisma.GetScalarType<T[P], UserPermissionGroupByOutputType[P]>;
}>>;
export type UserPermissionWhereInput = {
    AND?: Prisma.UserPermissionWhereInput | Prisma.UserPermissionWhereInput[];
    OR?: Prisma.UserPermissionWhereInput[];
    NOT?: Prisma.UserPermissionWhereInput | Prisma.UserPermissionWhereInput[];
    id?: Prisma.StringFilter<"UserPermission"> | string;
    userId?: Prisma.StringFilter<"UserPermission"> | string;
    permissionId?: Prisma.StringFilter<"UserPermission"> | string;
    createdAt?: Prisma.DateTimeFilter<"UserPermission"> | Date | string;
    user?: Prisma.XOR<Prisma.UserScalarRelationFilter, Prisma.UserWhereInput>;
    permission?: Prisma.XOR<Prisma.PermissionScalarRelationFilter, Prisma.PermissionWhereInput>;
};
export type UserPermissionOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    permissionId?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    user?: Prisma.UserOrderByWithRelationInput;
    permission?: Prisma.PermissionOrderByWithRelationInput;
    _relevance?: Prisma.UserPermissionOrderByRelevanceInput;
};
export type UserPermissionWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    userId_permissionId?: Prisma.UserPermissionUserIdPermissionIdCompoundUniqueInput;
    AND?: Prisma.UserPermissionWhereInput | Prisma.UserPermissionWhereInput[];
    OR?: Prisma.UserPermissionWhereInput[];
    NOT?: Prisma.UserPermissionWhereInput | Prisma.UserPermissionWhereInput[];
    userId?: Prisma.StringFilter<"UserPermission"> | string;
    permissionId?: Prisma.StringFilter<"UserPermission"> | string;
    createdAt?: Prisma.DateTimeFilter<"UserPermission"> | Date | string;
    user?: Prisma.XOR<Prisma.UserScalarRelationFilter, Prisma.UserWhereInput>;
    permission?: Prisma.XOR<Prisma.PermissionScalarRelationFilter, Prisma.PermissionWhereInput>;
}, "id" | "userId_permissionId">;
export type UserPermissionOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    permissionId?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    _count?: Prisma.UserPermissionCountOrderByAggregateInput;
    _max?: Prisma.UserPermissionMaxOrderByAggregateInput;
    _min?: Prisma.UserPermissionMinOrderByAggregateInput;
};
export type UserPermissionScalarWhereWithAggregatesInput = {
    AND?: Prisma.UserPermissionScalarWhereWithAggregatesInput | Prisma.UserPermissionScalarWhereWithAggregatesInput[];
    OR?: Prisma.UserPermissionScalarWhereWithAggregatesInput[];
    NOT?: Prisma.UserPermissionScalarWhereWithAggregatesInput | Prisma.UserPermissionScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"UserPermission"> | string;
    userId?: Prisma.StringWithAggregatesFilter<"UserPermission"> | string;
    permissionId?: Prisma.StringWithAggregatesFilter<"UserPermission"> | string;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"UserPermission"> | Date | string;
};
export type UserPermissionCreateInput = {
    id?: string;
    createdAt?: Date | string;
    user: Prisma.UserCreateNestedOneWithoutUserPermissionsInput;
    permission: Prisma.PermissionCreateNestedOneWithoutUserPermissionsInput;
};
export type UserPermissionUncheckedCreateInput = {
    id?: string;
    userId: string;
    permissionId: string;
    createdAt?: Date | string;
};
export type UserPermissionUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    user?: Prisma.UserUpdateOneRequiredWithoutUserPermissionsNestedInput;
    permission?: Prisma.PermissionUpdateOneRequiredWithoutUserPermissionsNestedInput;
};
export type UserPermissionUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    userId?: Prisma.StringFieldUpdateOperationsInput | string;
    permissionId?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type UserPermissionCreateManyInput = {
    id?: string;
    userId: string;
    permissionId: string;
    createdAt?: Date | string;
};
export type UserPermissionUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type UserPermissionUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    userId?: Prisma.StringFieldUpdateOperationsInput | string;
    permissionId?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type UserPermissionListRelationFilter = {
    every?: Prisma.UserPermissionWhereInput;
    some?: Prisma.UserPermissionWhereInput;
    none?: Prisma.UserPermissionWhereInput;
};
export type UserPermissionOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type UserPermissionOrderByRelevanceInput = {
    fields: Prisma.UserPermissionOrderByRelevanceFieldEnum | Prisma.UserPermissionOrderByRelevanceFieldEnum[];
    sort: Prisma.SortOrder;
    search: string;
};
export type UserPermissionUserIdPermissionIdCompoundUniqueInput = {
    userId: string;
    permissionId: string;
};
export type UserPermissionCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    permissionId?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
};
export type UserPermissionMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    permissionId?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
};
export type UserPermissionMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    permissionId?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
};
export type UserPermissionCreateNestedManyWithoutUserInput = {
    create?: Prisma.XOR<Prisma.UserPermissionCreateWithoutUserInput, Prisma.UserPermissionUncheckedCreateWithoutUserInput> | Prisma.UserPermissionCreateWithoutUserInput[] | Prisma.UserPermissionUncheckedCreateWithoutUserInput[];
    connectOrCreate?: Prisma.UserPermissionCreateOrConnectWithoutUserInput | Prisma.UserPermissionCreateOrConnectWithoutUserInput[];
    createMany?: Prisma.UserPermissionCreateManyUserInputEnvelope;
    connect?: Prisma.UserPermissionWhereUniqueInput | Prisma.UserPermissionWhereUniqueInput[];
};
export type UserPermissionUncheckedCreateNestedManyWithoutUserInput = {
    create?: Prisma.XOR<Prisma.UserPermissionCreateWithoutUserInput, Prisma.UserPermissionUncheckedCreateWithoutUserInput> | Prisma.UserPermissionCreateWithoutUserInput[] | Prisma.UserPermissionUncheckedCreateWithoutUserInput[];
    connectOrCreate?: Prisma.UserPermissionCreateOrConnectWithoutUserInput | Prisma.UserPermissionCreateOrConnectWithoutUserInput[];
    createMany?: Prisma.UserPermissionCreateManyUserInputEnvelope;
    connect?: Prisma.UserPermissionWhereUniqueInput | Prisma.UserPermissionWhereUniqueInput[];
};
export type UserPermissionUpdateManyWithoutUserNestedInput = {
    create?: Prisma.XOR<Prisma.UserPermissionCreateWithoutUserInput, Prisma.UserPermissionUncheckedCreateWithoutUserInput> | Prisma.UserPermissionCreateWithoutUserInput[] | Prisma.UserPermissionUncheckedCreateWithoutUserInput[];
    connectOrCreate?: Prisma.UserPermissionCreateOrConnectWithoutUserInput | Prisma.UserPermissionCreateOrConnectWithoutUserInput[];
    upsert?: Prisma.UserPermissionUpsertWithWhereUniqueWithoutUserInput | Prisma.UserPermissionUpsertWithWhereUniqueWithoutUserInput[];
    createMany?: Prisma.UserPermissionCreateManyUserInputEnvelope;
    set?: Prisma.UserPermissionWhereUniqueInput | Prisma.UserPermissionWhereUniqueInput[];
    disconnect?: Prisma.UserPermissionWhereUniqueInput | Prisma.UserPermissionWhereUniqueInput[];
    delete?: Prisma.UserPermissionWhereUniqueInput | Prisma.UserPermissionWhereUniqueInput[];
    connect?: Prisma.UserPermissionWhereUniqueInput | Prisma.UserPermissionWhereUniqueInput[];
    update?: Prisma.UserPermissionUpdateWithWhereUniqueWithoutUserInput | Prisma.UserPermissionUpdateWithWhereUniqueWithoutUserInput[];
    updateMany?: Prisma.UserPermissionUpdateManyWithWhereWithoutUserInput | Prisma.UserPermissionUpdateManyWithWhereWithoutUserInput[];
    deleteMany?: Prisma.UserPermissionScalarWhereInput | Prisma.UserPermissionScalarWhereInput[];
};
export type UserPermissionUncheckedUpdateManyWithoutUserNestedInput = {
    create?: Prisma.XOR<Prisma.UserPermissionCreateWithoutUserInput, Prisma.UserPermissionUncheckedCreateWithoutUserInput> | Prisma.UserPermissionCreateWithoutUserInput[] | Prisma.UserPermissionUncheckedCreateWithoutUserInput[];
    connectOrCreate?: Prisma.UserPermissionCreateOrConnectWithoutUserInput | Prisma.UserPermissionCreateOrConnectWithoutUserInput[];
    upsert?: Prisma.UserPermissionUpsertWithWhereUniqueWithoutUserInput | Prisma.UserPermissionUpsertWithWhereUniqueWithoutUserInput[];
    createMany?: Prisma.UserPermissionCreateManyUserInputEnvelope;
    set?: Prisma.UserPermissionWhereUniqueInput | Prisma.UserPermissionWhereUniqueInput[];
    disconnect?: Prisma.UserPermissionWhereUniqueInput | Prisma.UserPermissionWhereUniqueInput[];
    delete?: Prisma.UserPermissionWhereUniqueInput | Prisma.UserPermissionWhereUniqueInput[];
    connect?: Prisma.UserPermissionWhereUniqueInput | Prisma.UserPermissionWhereUniqueInput[];
    update?: Prisma.UserPermissionUpdateWithWhereUniqueWithoutUserInput | Prisma.UserPermissionUpdateWithWhereUniqueWithoutUserInput[];
    updateMany?: Prisma.UserPermissionUpdateManyWithWhereWithoutUserInput | Prisma.UserPermissionUpdateManyWithWhereWithoutUserInput[];
    deleteMany?: Prisma.UserPermissionScalarWhereInput | Prisma.UserPermissionScalarWhereInput[];
};
export type UserPermissionCreateNestedManyWithoutPermissionInput = {
    create?: Prisma.XOR<Prisma.UserPermissionCreateWithoutPermissionInput, Prisma.UserPermissionUncheckedCreateWithoutPermissionInput> | Prisma.UserPermissionCreateWithoutPermissionInput[] | Prisma.UserPermissionUncheckedCreateWithoutPermissionInput[];
    connectOrCreate?: Prisma.UserPermissionCreateOrConnectWithoutPermissionInput | Prisma.UserPermissionCreateOrConnectWithoutPermissionInput[];
    createMany?: Prisma.UserPermissionCreateManyPermissionInputEnvelope;
    connect?: Prisma.UserPermissionWhereUniqueInput | Prisma.UserPermissionWhereUniqueInput[];
};
export type UserPermissionUncheckedCreateNestedManyWithoutPermissionInput = {
    create?: Prisma.XOR<Prisma.UserPermissionCreateWithoutPermissionInput, Prisma.UserPermissionUncheckedCreateWithoutPermissionInput> | Prisma.UserPermissionCreateWithoutPermissionInput[] | Prisma.UserPermissionUncheckedCreateWithoutPermissionInput[];
    connectOrCreate?: Prisma.UserPermissionCreateOrConnectWithoutPermissionInput | Prisma.UserPermissionCreateOrConnectWithoutPermissionInput[];
    createMany?: Prisma.UserPermissionCreateManyPermissionInputEnvelope;
    connect?: Prisma.UserPermissionWhereUniqueInput | Prisma.UserPermissionWhereUniqueInput[];
};
export type UserPermissionUpdateManyWithoutPermissionNestedInput = {
    create?: Prisma.XOR<Prisma.UserPermissionCreateWithoutPermissionInput, Prisma.UserPermissionUncheckedCreateWithoutPermissionInput> | Prisma.UserPermissionCreateWithoutPermissionInput[] | Prisma.UserPermissionUncheckedCreateWithoutPermissionInput[];
    connectOrCreate?: Prisma.UserPermissionCreateOrConnectWithoutPermissionInput | Prisma.UserPermissionCreateOrConnectWithoutPermissionInput[];
    upsert?: Prisma.UserPermissionUpsertWithWhereUniqueWithoutPermissionInput | Prisma.UserPermissionUpsertWithWhereUniqueWithoutPermissionInput[];
    createMany?: Prisma.UserPermissionCreateManyPermissionInputEnvelope;
    set?: Prisma.UserPermissionWhereUniqueInput | Prisma.UserPermissionWhereUniqueInput[];
    disconnect?: Prisma.UserPermissionWhereUniqueInput | Prisma.UserPermissionWhereUniqueInput[];
    delete?: Prisma.UserPermissionWhereUniqueInput | Prisma.UserPermissionWhereUniqueInput[];
    connect?: Prisma.UserPermissionWhereUniqueInput | Prisma.UserPermissionWhereUniqueInput[];
    update?: Prisma.UserPermissionUpdateWithWhereUniqueWithoutPermissionInput | Prisma.UserPermissionUpdateWithWhereUniqueWithoutPermissionInput[];
    updateMany?: Prisma.UserPermissionUpdateManyWithWhereWithoutPermissionInput | Prisma.UserPermissionUpdateManyWithWhereWithoutPermissionInput[];
    deleteMany?: Prisma.UserPermissionScalarWhereInput | Prisma.UserPermissionScalarWhereInput[];
};
export type UserPermissionUncheckedUpdateManyWithoutPermissionNestedInput = {
    create?: Prisma.XOR<Prisma.UserPermissionCreateWithoutPermissionInput, Prisma.UserPermissionUncheckedCreateWithoutPermissionInput> | Prisma.UserPermissionCreateWithoutPermissionInput[] | Prisma.UserPermissionUncheckedCreateWithoutPermissionInput[];
    connectOrCreate?: Prisma.UserPermissionCreateOrConnectWithoutPermissionInput | Prisma.UserPermissionCreateOrConnectWithoutPermissionInput[];
    upsert?: Prisma.UserPermissionUpsertWithWhereUniqueWithoutPermissionInput | Prisma.UserPermissionUpsertWithWhereUniqueWithoutPermissionInput[];
    createMany?: Prisma.UserPermissionCreateManyPermissionInputEnvelope;
    set?: Prisma.UserPermissionWhereUniqueInput | Prisma.UserPermissionWhereUniqueInput[];
    disconnect?: Prisma.UserPermissionWhereUniqueInput | Prisma.UserPermissionWhereUniqueInput[];
    delete?: Prisma.UserPermissionWhereUniqueInput | Prisma.UserPermissionWhereUniqueInput[];
    connect?: Prisma.UserPermissionWhereUniqueInput | Prisma.UserPermissionWhereUniqueInput[];
    update?: Prisma.UserPermissionUpdateWithWhereUniqueWithoutPermissionInput | Prisma.UserPermissionUpdateWithWhereUniqueWithoutPermissionInput[];
    updateMany?: Prisma.UserPermissionUpdateManyWithWhereWithoutPermissionInput | Prisma.UserPermissionUpdateManyWithWhereWithoutPermissionInput[];
    deleteMany?: Prisma.UserPermissionScalarWhereInput | Prisma.UserPermissionScalarWhereInput[];
};
export type UserPermissionCreateWithoutUserInput = {
    id?: string;
    createdAt?: Date | string;
    permission: Prisma.PermissionCreateNestedOneWithoutUserPermissionsInput;
};
export type UserPermissionUncheckedCreateWithoutUserInput = {
    id?: string;
    permissionId: string;
    createdAt?: Date | string;
};
export type UserPermissionCreateOrConnectWithoutUserInput = {
    where: Prisma.UserPermissionWhereUniqueInput;
    create: Prisma.XOR<Prisma.UserPermissionCreateWithoutUserInput, Prisma.UserPermissionUncheckedCreateWithoutUserInput>;
};
export type UserPermissionCreateManyUserInputEnvelope = {
    data: Prisma.UserPermissionCreateManyUserInput | Prisma.UserPermissionCreateManyUserInput[];
    skipDuplicates?: boolean;
};
export type UserPermissionUpsertWithWhereUniqueWithoutUserInput = {
    where: Prisma.UserPermissionWhereUniqueInput;
    update: Prisma.XOR<Prisma.UserPermissionUpdateWithoutUserInput, Prisma.UserPermissionUncheckedUpdateWithoutUserInput>;
    create: Prisma.XOR<Prisma.UserPermissionCreateWithoutUserInput, Prisma.UserPermissionUncheckedCreateWithoutUserInput>;
};
export type UserPermissionUpdateWithWhereUniqueWithoutUserInput = {
    where: Prisma.UserPermissionWhereUniqueInput;
    data: Prisma.XOR<Prisma.UserPermissionUpdateWithoutUserInput, Prisma.UserPermissionUncheckedUpdateWithoutUserInput>;
};
export type UserPermissionUpdateManyWithWhereWithoutUserInput = {
    where: Prisma.UserPermissionScalarWhereInput;
    data: Prisma.XOR<Prisma.UserPermissionUpdateManyMutationInput, Prisma.UserPermissionUncheckedUpdateManyWithoutUserInput>;
};
export type UserPermissionScalarWhereInput = {
    AND?: Prisma.UserPermissionScalarWhereInput | Prisma.UserPermissionScalarWhereInput[];
    OR?: Prisma.UserPermissionScalarWhereInput[];
    NOT?: Prisma.UserPermissionScalarWhereInput | Prisma.UserPermissionScalarWhereInput[];
    id?: Prisma.StringFilter<"UserPermission"> | string;
    userId?: Prisma.StringFilter<"UserPermission"> | string;
    permissionId?: Prisma.StringFilter<"UserPermission"> | string;
    createdAt?: Prisma.DateTimeFilter<"UserPermission"> | Date | string;
};
export type UserPermissionCreateWithoutPermissionInput = {
    id?: string;
    createdAt?: Date | string;
    user: Prisma.UserCreateNestedOneWithoutUserPermissionsInput;
};
export type UserPermissionUncheckedCreateWithoutPermissionInput = {
    id?: string;
    userId: string;
    createdAt?: Date | string;
};
export type UserPermissionCreateOrConnectWithoutPermissionInput = {
    where: Prisma.UserPermissionWhereUniqueInput;
    create: Prisma.XOR<Prisma.UserPermissionCreateWithoutPermissionInput, Prisma.UserPermissionUncheckedCreateWithoutPermissionInput>;
};
export type UserPermissionCreateManyPermissionInputEnvelope = {
    data: Prisma.UserPermissionCreateManyPermissionInput | Prisma.UserPermissionCreateManyPermissionInput[];
    skipDuplicates?: boolean;
};
export type UserPermissionUpsertWithWhereUniqueWithoutPermissionInput = {
    where: Prisma.UserPermissionWhereUniqueInput;
    update: Prisma.XOR<Prisma.UserPermissionUpdateWithoutPermissionInput, Prisma.UserPermissionUncheckedUpdateWithoutPermissionInput>;
    create: Prisma.XOR<Prisma.UserPermissionCreateWithoutPermissionInput, Prisma.UserPermissionUncheckedCreateWithoutPermissionInput>;
};
export type UserPermissionUpdateWithWhereUniqueWithoutPermissionInput = {
    where: Prisma.UserPermissionWhereUniqueInput;
    data: Prisma.XOR<Prisma.UserPermissionUpdateWithoutPermissionInput, Prisma.UserPermissionUncheckedUpdateWithoutPermissionInput>;
};
export type UserPermissionUpdateManyWithWhereWithoutPermissionInput = {
    where: Prisma.UserPermissionScalarWhereInput;
    data: Prisma.XOR<Prisma.UserPermissionUpdateManyMutationInput, Prisma.UserPermissionUncheckedUpdateManyWithoutPermissionInput>;
};
export type UserPermissionCreateManyUserInput = {
    id?: string;
    permissionId: string;
    createdAt?: Date | string;
};
export type UserPermissionUpdateWithoutUserInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    permission?: Prisma.PermissionUpdateOneRequiredWithoutUserPermissionsNestedInput;
};
export type UserPermissionUncheckedUpdateWithoutUserInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    permissionId?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type UserPermissionUncheckedUpdateManyWithoutUserInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    permissionId?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type UserPermissionCreateManyPermissionInput = {
    id?: string;
    userId: string;
    createdAt?: Date | string;
};
export type UserPermissionUpdateWithoutPermissionInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    user?: Prisma.UserUpdateOneRequiredWithoutUserPermissionsNestedInput;
};
export type UserPermissionUncheckedUpdateWithoutPermissionInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    userId?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type UserPermissionUncheckedUpdateManyWithoutPermissionInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    userId?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type UserPermissionSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    userId?: boolean;
    permissionId?: boolean;
    createdAt?: boolean;
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    permission?: boolean | Prisma.PermissionDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["userPermission"]>;
export type UserPermissionSelectScalar = {
    id?: boolean;
    userId?: boolean;
    permissionId?: boolean;
    createdAt?: boolean;
};
export type UserPermissionOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "userId" | "permissionId" | "createdAt", ExtArgs["result"]["userPermission"]>;
export type UserPermissionInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    permission?: boolean | Prisma.PermissionDefaultArgs<ExtArgs>;
};
export type $UserPermissionPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "UserPermission";
    objects: {
        user: Prisma.$UserPayload<ExtArgs>;
        permission: Prisma.$PermissionPayload<ExtArgs>;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        userId: string;
        permissionId: string;
        createdAt: Date;
    }, ExtArgs["result"]["userPermission"]>;
    composites: {};
};
export type UserPermissionGetPayload<S extends boolean | null | undefined | UserPermissionDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$UserPermissionPayload, S>;
export type UserPermissionCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<UserPermissionFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: UserPermissionCountAggregateInputType | true;
};
export interface UserPermissionDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['UserPermission'];
        meta: {
            name: 'UserPermission';
        };
    };
    findUnique<T extends UserPermissionFindUniqueArgs>(args: Prisma.SelectSubset<T, UserPermissionFindUniqueArgs<ExtArgs>>): Prisma.Prisma__UserPermissionClient<runtime.Types.Result.GetResult<Prisma.$UserPermissionPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends UserPermissionFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, UserPermissionFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__UserPermissionClient<runtime.Types.Result.GetResult<Prisma.$UserPermissionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends UserPermissionFindFirstArgs>(args?: Prisma.SelectSubset<T, UserPermissionFindFirstArgs<ExtArgs>>): Prisma.Prisma__UserPermissionClient<runtime.Types.Result.GetResult<Prisma.$UserPermissionPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends UserPermissionFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, UserPermissionFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__UserPermissionClient<runtime.Types.Result.GetResult<Prisma.$UserPermissionPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends UserPermissionFindManyArgs>(args?: Prisma.SelectSubset<T, UserPermissionFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$UserPermissionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends UserPermissionCreateArgs>(args: Prisma.SelectSubset<T, UserPermissionCreateArgs<ExtArgs>>): Prisma.Prisma__UserPermissionClient<runtime.Types.Result.GetResult<Prisma.$UserPermissionPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends UserPermissionCreateManyArgs>(args?: Prisma.SelectSubset<T, UserPermissionCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    delete<T extends UserPermissionDeleteArgs>(args: Prisma.SelectSubset<T, UserPermissionDeleteArgs<ExtArgs>>): Prisma.Prisma__UserPermissionClient<runtime.Types.Result.GetResult<Prisma.$UserPermissionPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends UserPermissionUpdateArgs>(args: Prisma.SelectSubset<T, UserPermissionUpdateArgs<ExtArgs>>): Prisma.Prisma__UserPermissionClient<runtime.Types.Result.GetResult<Prisma.$UserPermissionPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends UserPermissionDeleteManyArgs>(args?: Prisma.SelectSubset<T, UserPermissionDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends UserPermissionUpdateManyArgs>(args: Prisma.SelectSubset<T, UserPermissionUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    upsert<T extends UserPermissionUpsertArgs>(args: Prisma.SelectSubset<T, UserPermissionUpsertArgs<ExtArgs>>): Prisma.Prisma__UserPermissionClient<runtime.Types.Result.GetResult<Prisma.$UserPermissionPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends UserPermissionCountArgs>(args?: Prisma.Subset<T, UserPermissionCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], UserPermissionCountAggregateOutputType> : number>;
    aggregate<T extends UserPermissionAggregateArgs>(args: Prisma.Subset<T, UserPermissionAggregateArgs>): Prisma.PrismaPromise<GetUserPermissionAggregateType<T>>;
    groupBy<T extends UserPermissionGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: UserPermissionGroupByArgs['orderBy'];
    } : {
        orderBy?: UserPermissionGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, UserPermissionGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetUserPermissionGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: UserPermissionFieldRefs;
}
export interface Prisma__UserPermissionClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    user<T extends Prisma.UserDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.UserDefaultArgs<ExtArgs>>): Prisma.Prisma__UserClient<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    permission<T extends Prisma.PermissionDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.PermissionDefaultArgs<ExtArgs>>): Prisma.Prisma__PermissionClient<runtime.Types.Result.GetResult<Prisma.$PermissionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface UserPermissionFieldRefs {
    readonly id: Prisma.FieldRef<"UserPermission", 'String'>;
    readonly userId: Prisma.FieldRef<"UserPermission", 'String'>;
    readonly permissionId: Prisma.FieldRef<"UserPermission", 'String'>;
    readonly createdAt: Prisma.FieldRef<"UserPermission", 'DateTime'>;
}
export type UserPermissionFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.UserPermissionSelect<ExtArgs> | null;
    omit?: Prisma.UserPermissionOmit<ExtArgs> | null;
    include?: Prisma.UserPermissionInclude<ExtArgs> | null;
    where: Prisma.UserPermissionWhereUniqueInput;
};
export type UserPermissionFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.UserPermissionSelect<ExtArgs> | null;
    omit?: Prisma.UserPermissionOmit<ExtArgs> | null;
    include?: Prisma.UserPermissionInclude<ExtArgs> | null;
    where: Prisma.UserPermissionWhereUniqueInput;
};
export type UserPermissionFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.UserPermissionSelect<ExtArgs> | null;
    omit?: Prisma.UserPermissionOmit<ExtArgs> | null;
    include?: Prisma.UserPermissionInclude<ExtArgs> | null;
    where?: Prisma.UserPermissionWhereInput;
    orderBy?: Prisma.UserPermissionOrderByWithRelationInput | Prisma.UserPermissionOrderByWithRelationInput[];
    cursor?: Prisma.UserPermissionWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.UserPermissionScalarFieldEnum | Prisma.UserPermissionScalarFieldEnum[];
};
export type UserPermissionFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.UserPermissionSelect<ExtArgs> | null;
    omit?: Prisma.UserPermissionOmit<ExtArgs> | null;
    include?: Prisma.UserPermissionInclude<ExtArgs> | null;
    where?: Prisma.UserPermissionWhereInput;
    orderBy?: Prisma.UserPermissionOrderByWithRelationInput | Prisma.UserPermissionOrderByWithRelationInput[];
    cursor?: Prisma.UserPermissionWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.UserPermissionScalarFieldEnum | Prisma.UserPermissionScalarFieldEnum[];
};
export type UserPermissionFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.UserPermissionSelect<ExtArgs> | null;
    omit?: Prisma.UserPermissionOmit<ExtArgs> | null;
    include?: Prisma.UserPermissionInclude<ExtArgs> | null;
    where?: Prisma.UserPermissionWhereInput;
    orderBy?: Prisma.UserPermissionOrderByWithRelationInput | Prisma.UserPermissionOrderByWithRelationInput[];
    cursor?: Prisma.UserPermissionWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.UserPermissionScalarFieldEnum | Prisma.UserPermissionScalarFieldEnum[];
};
export type UserPermissionCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.UserPermissionSelect<ExtArgs> | null;
    omit?: Prisma.UserPermissionOmit<ExtArgs> | null;
    include?: Prisma.UserPermissionInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.UserPermissionCreateInput, Prisma.UserPermissionUncheckedCreateInput>;
};
export type UserPermissionCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.UserPermissionCreateManyInput | Prisma.UserPermissionCreateManyInput[];
    skipDuplicates?: boolean;
};
export type UserPermissionUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.UserPermissionSelect<ExtArgs> | null;
    omit?: Prisma.UserPermissionOmit<ExtArgs> | null;
    include?: Prisma.UserPermissionInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.UserPermissionUpdateInput, Prisma.UserPermissionUncheckedUpdateInput>;
    where: Prisma.UserPermissionWhereUniqueInput;
};
export type UserPermissionUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.UserPermissionUpdateManyMutationInput, Prisma.UserPermissionUncheckedUpdateManyInput>;
    where?: Prisma.UserPermissionWhereInput;
    limit?: number;
};
export type UserPermissionUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.UserPermissionSelect<ExtArgs> | null;
    omit?: Prisma.UserPermissionOmit<ExtArgs> | null;
    include?: Prisma.UserPermissionInclude<ExtArgs> | null;
    where: Prisma.UserPermissionWhereUniqueInput;
    create: Prisma.XOR<Prisma.UserPermissionCreateInput, Prisma.UserPermissionUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.UserPermissionUpdateInput, Prisma.UserPermissionUncheckedUpdateInput>;
};
export type UserPermissionDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.UserPermissionSelect<ExtArgs> | null;
    omit?: Prisma.UserPermissionOmit<ExtArgs> | null;
    include?: Prisma.UserPermissionInclude<ExtArgs> | null;
    where: Prisma.UserPermissionWhereUniqueInput;
};
export type UserPermissionDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.UserPermissionWhereInput;
    limit?: number;
};
export type UserPermissionDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.UserPermissionSelect<ExtArgs> | null;
    omit?: Prisma.UserPermissionOmit<ExtArgs> | null;
    include?: Prisma.UserPermissionInclude<ExtArgs> | null;
};
