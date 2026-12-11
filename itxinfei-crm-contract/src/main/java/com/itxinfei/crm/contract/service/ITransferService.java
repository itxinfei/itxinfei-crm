package com.itxinfei.crm.contract.service;

import com.itxinfei.crm.common.core.domain.entity.SysUser;
import com.itxinfei.crm.contract.domain.vo.TransferVo;

import java.util.List;
import java.util.Map;

public interface ITransferService {

    public List<TransferVo> selectTransferList(SysUser user);


    public Map<String,Object> assignment(String type, Long userId, Long transferUserId);
}
