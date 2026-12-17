package com.itxinfei.crm.clues.task;

import com.itxinfei.crm.clues.domain.TbAssignRecord;
import com.itxinfei.crm.clues.domain.TbClue;
import com.itxinfei.crm.clues.mapper.TbClueMapper;
import com.itxinfei.crm.clues.service.ITbAssignRecordService;
import com.itxinfei.crm.clues.service.ITbClueService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Component;

/**
 * 线索池规则
 */
@Component("ruleCluesPoolTask")
public class RuleCluePoolTask {

    private static final org.slf4j.Logger log = org.slf4j.LoggerFactory.getLogger(RuleCluePoolTask.class);

    @Autowired
    private ITbClueService tbClueService;


    //线程池回收回调
    public void recovery(String id)
    {
        TbClue tbClue= tbClueService.selectTbClueById(Long.valueOf(id));
        if(tbClue!=null){
           tbClueService.updateStatus(tbClue.getId(), TbClue.StatusType.RECOVERY.getValue());
        }
        log.info("-------------recovery" + tbClue);
    }


    //线索池告警回调
    public void warn(String id){
        TbClue tbClue= tbClueService.selectTbClueById(Long.valueOf(id));
        if(tbClue!=null){
//            tbClue.setStatus("3");
//            tbClueService.updateTbClue(tbClue);
        }
        log.info("-------------warn" + tbClue);
    }

}
