package com.itxinfei.crm.web.controller.clues;


import com.itxinfei.crm.clues.domain.TbClue;
import com.itxinfei.crm.clues.domain.TbClueTrackRecord;
import com.itxinfei.crm.clues.domain.vo.ClueTrackRecordVo;
import com.itxinfei.crm.clues.service.ITbClueTrackRecordService;
import com.itxinfei.crm.common.annotation.Log;
import com.itxinfei.crm.common.core.controller.BaseController;
import com.itxinfei.crm.common.core.domain.AjaxResult;
import com.itxinfei.crm.common.core.page.TableDataInfo;
import com.itxinfei.crm.common.enums.BusinessType;
import com.itxinfei.crm.common.utils.DateUtils;
import com.itxinfei.crm.common.utils.SecurityUtils;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;


/**
 * 线索跟进记录Controller
 * @date 2021-04-22
 */
@RestController
@RequestMapping("/clues/record")
public class TbClueTrackRecordController extends BaseController {

    @Autowired
    private ITbClueTrackRecordService tbClueTrackRecordService;

    /**
     * 查询线索跟进记录列表
     */
    @PreAuthorize("@ss.hasPermi('clues:record:list')")
    @GetMapping("/list")
    public TableDataInfo list(@RequestParam("clueId")Long clueId) {
        startPage();
        List<TbClueTrackRecord> list = tbClueTrackRecordService.selectTbClueTrackRecordList(clueId);
        return getDataTable(list);
    }

    /**
     * 新增线索跟进记录
     */
    @PreAuthorize("@ss.hasPermi('clues:record:add')")
    @Log(title = "线索跟进记录", businessType = BusinessType.INSERT)
    @PostMapping
    public AjaxResult add(@RequestBody ClueTrackRecordVo tbClueTrackRecord) {
        TbClueTrackRecord trackRecord=new TbClueTrackRecord();
        BeanUtils.copyProperties(tbClueTrackRecord,trackRecord);
        trackRecord.setCreateTime(DateUtils.getNowDate());
        trackRecord.setCreateBy(SecurityUtils.getUsername());
        TbClue tbClue=new TbClue();
        BeanUtils.copyProperties(tbClueTrackRecord,tbClue);
        tbClue.setStatus(TbClue.StatusType.FOLLOWING.getValue()); //进行中
        tbClue.setId(tbClueTrackRecord.getClueId());
        return toAjax(tbClueTrackRecordService.insertTbClueTrackRecord(tbClue,trackRecord));
    }

}
