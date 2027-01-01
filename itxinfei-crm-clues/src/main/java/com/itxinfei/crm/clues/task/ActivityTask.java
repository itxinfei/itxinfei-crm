package com.itxinfei.crm.clues.task;

import com.itxinfei.crm.clues.domain.TbActivity;
import com.itxinfei.crm.clues.service.ITbActivityService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Component;

/**
 * @author itxinfei（心飞为你飞）
 */
@Component("activityTask")
public class ActivityTask {

    @Autowired
    ITbActivityService tbActivityService;

    //活动结束任务调用
    public void finish(String id)
    {
        TbActivity tbActivity= tbActivityService.selectTbActivityById(Long.parseLong(id));
        tbActivity.setStatus("4");
        tbActivityService.updateTbActivity(tbActivity);
    }
}
