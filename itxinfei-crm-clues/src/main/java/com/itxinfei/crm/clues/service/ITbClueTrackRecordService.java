package com.itxinfei.crm.clues.service;


import com.itxinfei.crm.clues.domain.TbClue;
import com.itxinfei.crm.clues.domain.TbClueTrackRecord;

import java.util.List;

/**
 * 线索跟进记录Service接口
 * 
 * @author itxinfei（心飞为你飞）
 * @date 2022-04-19
 */
public interface ITbClueTrackRecordService {

    /**
     * 跟进线索id查询线索跟进记录
     * @param clueId
     * @return
     */
    public List<TbClueTrackRecord> selectTbClueTrackRecordList(Long clueId);

    /**
     * 添加线索跟进记录
     * @param tbClue
     * @param tbClueTrackRecord
     * @return
     */
    public int insertTbClueTrackRecord(TbClue tbClue, TbClueTrackRecord tbClueTrackRecord);

}
