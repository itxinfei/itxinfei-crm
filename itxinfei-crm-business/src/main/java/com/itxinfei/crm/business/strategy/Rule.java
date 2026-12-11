package com.itxinfei.crm.business.strategy;

import com.itxinfei.crm.business.domain.TbBusiness;

/**
 * 线索转商机使用的规则
 */
public interface Rule {

    Integer transforBusiness(TbBusiness tbBusiness);
}
